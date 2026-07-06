import { supabase } from '../lib/supabase';

// --- CRITERIA API ---
export const getCriteria = async () => {
  const { data, error } = await supabase
    .from('kriteria')
    .select('*');
  
  if (error) throw new Error(error.message);
  
  // Format weight to float
  return data.map(r => ({
    id: r.id,
    name: r.name,
    type: r.type,
    weight: parseFloat(r.weight)
  }));
};

export const addCriterion = async (criterion) => {
  const id = 'C' + Date.now();
  const parsedWeight = parseFloat(criterion.weight);
  
  const { data, error } = await supabase
    .from('kriteria')
    .insert([
      { id, name: criterion.name, type: criterion.type, weight: parsedWeight }
    ])
    .select();
  
  if (error) throw new Error(error.message);

  // Inisialisasi nilai kriteria ini = 0 untuk seluruh alternatif yang ada
  const { data: alternatives, error: altError } = await supabase
    .from('alternatif')
    .select('id');
    
  if (altError) throw new Error(altError.message);

  if (alternatives && alternatives.length > 0) {
    const scoresToInsert = alternatives.map(alt => ({
      alternatif_id: alt.id,
      kriteria_id: id,
      score: 0.0
    }));
    const { error: insertScoreError } = await supabase
      .from('nilai_alternatif')
      .insert(scoresToInsert);
      
    if (insertScoreError) throw new Error(insertScoreError.message);
  }

  return { id, name: criterion.name, type: criterion.type, weight: parsedWeight };
};

export const updateCriterion = async (id, criterion) => {
  const parsedWeight = parseFloat(criterion.weight);
  const { data, error } = await supabase
    .from('kriteria')
    .update({ name: criterion.name, type: criterion.type, weight: parsedWeight })
    .eq('id', id)
    .select();
    
  if (error) throw new Error(error.message);
  return data[0];
};

export const deleteCriterion = async (id) => {
  const { data, error } = await supabase
    .from('kriteria')
    .delete()
    .eq('id', id)
    .select();
    
  if (error) throw new Error(error.message);
  return data;
};

// --- ALTERNATIVES API ---
export const getAlternatives = async () => {
  const { data, error } = await supabase
    .from('alternatif')
    .select('*');
    
  if (error) throw new Error(error.message);
  return data;
};

export const addAlternative = async (alternative) => {
  const id = 'A' + Date.now();
  const { data, error } = await supabase
    .from('alternatif')
    .insert([
      { id, name: alternative.name }
    ])
    .select();
    
  if (error) throw new Error(error.message);

  // Inisialisasi nilai seluruh kriteria yang ada = 0 untuk alternatif baru ini
  const { data: criteria, error: critError } = await supabase
    .from('kriteria')
    .select('id');
    
  if (critError) throw new Error(critError.message);

  if (criteria && criteria.length > 0) {
    const scoresToInsert = criteria.map(crit => ({
      alternatif_id: id,
      kriteria_id: crit.id,
      score: 0.0
    }));
    const { error: insertScoreError } = await supabase
      .from('nilai_alternatif')
      .insert(scoresToInsert);
      
    if (insertScoreError) throw new Error(insertScoreError.message);
  }

  return { id, name: alternative.name };
};

export const updateAlternative = async (id, alternative) => {
  const { data, error } = await supabase
    .from('alternatif')
    .update({ name: alternative.name })
    .eq('id', id)
    .select();
    
  if (error) throw new Error(error.message);
  return data[0];
};

export const deleteAlternative = async (id) => {
  const { data, error } = await supabase
    .from('alternatif')
    .delete()
    .eq('id', id)
    .select();
    
  if (error) throw new Error(error.message);
  return data;
};

// --- SCORES API ---
export const getScores = async () => {
  const { data, error } = await supabase
    .from('nilai_alternatif')
    .select('*');
    
  if (error) throw new Error(error.message);

  // Format sebagai matrix mapping { [altId]: { [critId]: floatValue } }
  const matrix = {};
  data.forEach(r => {
    const altId = r.alternatif_id;
    const critId = r.kriteria_id;
    if (!matrix[altId]) {
      matrix[altId] = {};
    }
    matrix[altId][critId] = parseFloat(r.score);
  });
  return matrix;
};

export const updateScore = async (alternativeId, criterionId, score) => {
  const parsedScore = parseFloat(score);
  const { data, error } = await supabase
    .from('nilai_alternatif')
    .upsert({
      alternatif_id: alternativeId,
      kriteria_id: criterionId,
      score: parsedScore
    })
    .select();
    
  if (error) throw new Error(error.message);
  return data;
};

// --- DEMO RESET API ---
export const resetToDefault = async () => {
  // Delete all rows in order
  const { error: scoreErr } = await supabase.from('nilai_alternatif').delete().neq('alternatif_id', '');
  if (scoreErr) throw new Error(scoreErr.message);
  
  const { error: altErr } = await supabase.from('alternatif').delete().neq('id', '');
  if (altErr) throw new Error(altErr.message);
  
  const { error: critErr } = await supabase.from('kriteria').delete().neq('id', '');
  if (critErr) throw new Error(critErr.message);

  // Optional: insert dummy data back here if you want reset to insert defaults
  // For simplicity, returning empty lists like backend/controllers/apiController.js:resetDemoData
  return {
    criteria: [],
    alternatives: [],
    scores: {}
  };
};
