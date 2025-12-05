import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://yiybatrszoeygdqytfji.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlpeWJhdHJzem9leWdkcXl0ZmppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4ODUwMDIsImV4cCI6MjA4MDQ2MTAwMn0.o8EAh82F3VtcAxSs_jJi7kWHqLSM0eoR9DUQ8JiI61I";

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getCabins() {
  const { data, error } = await supabase
    .from("cabins")
    .select("*")
    .order("created_at");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}


export async function getCabin(id) {
  const { data, error } = await supabase
    .from("cabins")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be loaded");
  
     } }
