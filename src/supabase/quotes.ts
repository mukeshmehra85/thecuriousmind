import { getSupabaseClient } from './client.js';
import {
  quotePayloadSchema,
  toQuote,
  type Quote,
  type QuoteInput,
  type QuotePayload,
  type QuoteRecord,
} from './types.js';

const TABLE = 'quotes';

/** Validates input (applying PRD defaults) and inserts a new quote. */
export async function createQuote(input: QuoteInput): Promise<Quote> {
  const payload = quotePayloadSchema.parse(input);
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from(TABLE)
    .insert({ payload })
    .select()
    .single<QuoteRecord>();

  if (error) {
    throw new Error(`Failed to create quote: ${error.message}`);
  }
  return toQuote(data);
}

/** Retrieves a single quote by id, or null when it does not exist. */
export async function getQuoteById(id: string): Promise<Quote | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select()
    .eq('id', id)
    .single<QuoteRecord>();

  if (error) {
    throw new Error(`Failed to fetch quote ${id}: ${error.message}`);
  }
  return data ? toQuote(data) : null;
}

export async function getPendingQuote(): Promise<Quote | null> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from(TABLE)
    .select()
    .eq('status', 'pending')
    .maybeSingle<QuoteRecord>();

  if (error) {
    throw new Error(`Failed to fetch pending quote : ${error.message}`);
  }
  return data ? toQuote(data) : null;
}

/** Calls the `get_next_pending_quote` RPC: newest pending quote, or null when none exist. */
export async function getNextPendingQuote(): Promise<Quote | null> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .rpc('get_next_pending_quote')
    .maybeSingle<QuoteRecord>();

  if (error) {
    throw new Error(`Failed to fetch next pending quote: ${error.message}`);
  }
  return data ? toQuote(data) : null;
}

//Move to posted_quotes table
export async function moveToPostedTable(id: string) {
  try {
    const supabase = getSupabaseClient();
    let { data, error } = await supabase
      .from(TABLE)
      .select('payload')
      .eq('id', id).single<QuoteRecord>(); // Optional filter

    if (data) {
      const payload: QuotePayload = data.payload;
      const quoteData = { title: payload.title, url: payload.url, body: payload.body, caption: payload.caption }
      insertIntoPostQuotes(id, quoteData).then((result) => {
        console.log("Moved Succesfully! Now Deleting the quote")
        deleteQuote(id).then((result) => {
          console.log("Deleted the quote", result)
        }, consoleError);
      })
    }
    if (error) {
      throw new Error(`Failed to fetch next pending quote: ${error.message}`);
    }
  } catch {
    throw new Error(`Failed to Move`);
  }
}

function consoleError(error: Error) {
  console.log("Error occurred!", error)
}

export async function insertIntoPostQuotes(id: string, payload: QuoteInput) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('posted_quotes')
    .insert({ payload: payload, id: id })
    .select();
  console.log(data)
  if (error) {
    throw new Error(`Failed to insert pending quote: ${error.message}`);
  }
}

export interface ListQuotesOptions {
  status?: string;
  limit?: number;
  offset?: number;
}

/** Lists quotes, newest first, optionally filtered by status. */
export async function listQuotes(options: ListQuotesOptions = {}): Promise<Quote[]> {
  const supabase = getSupabaseClient();

  let query = supabase
    .from(TABLE)
    .select()
    .order('created_at', { ascending: false });

  if (options.status) {
    query = query.eq('status', options.status);
  }
  if (options.limit !== undefined || options.offset !== undefined) {
    const from = options.offset ?? 0;
    const to = from + (options.limit ?? 50) - 1;
    query = query.range(from, to);
  }

  const { data, error } = await query.returns<QuoteRecord[]>();
  if (error) {
    throw new Error(`Failed to list quotes: ${error.message}`);
  }
  return (data ?? []).map(toQuote);
}

/**
 * Merges `patch` into the existing payload, re-validates the result
 * (so defaults and hashtag normalization still apply), and saves it.
 * Returns the updated quote, or null when the id does not exist.
 */
export async function updateQuote(id: string, patch: Partial<QuoteInput>): Promise<Quote | null> {
  const supabase = getSupabaseClient();

  const existing = await getQuoteById(id);
  if (!existing) {
    return null;
  }

  //Only update specific fields instead of the entire object
  const updateData = {
    status: patch.status,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase.from(TABLE)
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update quote ${id}: ${error.message}`);
  }
  return toQuote(data);
}

/** Hard-deletes a quote. Returns true when a row was deleted. */
export async function deleteQuote(id: string): Promise<boolean> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from(TABLE)
    .delete()
    .eq('id', id)
    .select('id');

  if (error) {
    throw new Error(`Failed to delete quote ${id}: ${error.message}`);
  }
  return (data?.length ?? 0) > 0;
}
