import express from "express";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const app = express();
app.use(cors());
app.use(express.json());

// Supabase
const supabase = createClient(
  "https://YOUR-SUPABASE-URL.supabase.co",
  "YOUR-ANON-KEY"
);

// GET all places
app.get("/api/places", async (req, res) => {
  const { data } = await supabase.from("places").select("*");
  res.json(data);
});

// GET place by id
app.get("/api/places/:id", async (req, res) => {
  const { id } = req.params;
  const { data } = await supabase.from("places").select("*").eq("id", id).single();
  res.json(data);
});

// GET all foods
app.get("/api/foods", async (req, res) => {
  const { data } = await supabase.from("foods").select("*");
  res.json(data);
});

// GET food by id
app.get("/api/foods/:id", async (req, res) => {
  const { id } = req.params;
  const { data } = await supabase.from("foods").select("*").eq("id", id).single();
  res.json(data);
});

// Profile
app.get("/api/profile", async (req, res) => {
  const { data } = await supabase.from("profile").select("*").single();
  res.json(data);
});

app.listen(3000, () => console.log("API running on http://localhost:3000"));
