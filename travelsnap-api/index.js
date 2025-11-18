import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

// Load .env variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// =============================================
// ================   ROUTES   =================
// =============================================

// ------------------------
// GET /api/places (with search support)
// ------------------------
app.get("/api/places", async (req, res) => {
  try {
    const q = req.query.q;

    // Jika ada query pencarian (?q=xxx)
    if (q) {
      const { data, error } = await supabase
        .from("places")
        .select("*")
        .ilike("name", `%${q}%`);

      if (error) throw error;
      return res.json(data);
    }

    // Jika tidak ada search query
    const { data, error } = await supabase.from("places").select("*");
    if (error) throw error;
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------------
// GET /api/places/:id
// ------------------------
app.get("/api/places/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("places")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------------
// GET /api/foods (with search support)
// ------------------------
app.get("/api/foods", async (req, res) => {
  try {
    const q = req.query.q;

    // Jika ada query ?q=, cari berdasarkan nama
    if (q) {
      const { data, error } = await supabase
        .from("foods")
        .select("*")
        .ilike("name", `%${q}%`);

      if (error) throw error;
      return res.json(data);
    }

    // Jika tidak ada search
    const { data, error } = await supabase.from("foods").select("*");
    if (error) throw error;

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------------
// GET /api/foods/:id
// ------------------------
app.get("/api/foods/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("foods")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------------
// GET /api/profile
// ------------------------
app.get("/api/profile", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("profile")
      .select("*")
      .single();

    if (error) throw error;
    res.json(data);
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================================
// ============== START SERVER =================
// =============================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
