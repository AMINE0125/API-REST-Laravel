<?php

namespace App\Http\Controllers;

use App\Models\Livre;
use Illuminate\Http\Request;

class LivreController extends Controller
{
    
    public function index()
{
    $livres = Livre::all();

    return response()->json($livres, 200);
}

   public function store(Request $request)
{
    $validated = $request->validate([
        'titre' => 'required|string|max:255',
        'auteur' => 'required|string|max:150',
        'prix' => 'required|numeric|min:0',
        'quantite' => 'required|integer|min:0',
    ]);

    $livre = Livre::create($validated);

    return response()->json($livre, 201);
}

   
   public function show(string $id)
{
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre non trouvé'
        ], 404);
    }

    return response()->json($livre, 200);
}

   
   public function update(Request $request, string $id)
{
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre non trouvé'
        ], 404);
    }

    $rules = $request->isMethod('put') ? [
        'titre' => 'required|string|max:255',
        'auteur' => 'required|string|max:150',
        'prix' => 'required|numeric|min:0',
        'quantite' => 'required|integer|min:0',
    ] : [
        'titre' => 'sometimes|required|string|max:255',
        'auteur' => 'sometimes|required|string|max:150',
        'prix' => 'sometimes|required|numeric|min:0',
        'quantite' => 'sometimes|required|integer|min:0',
    ];

    $validated = $request->validate($rules);

    $livre->update($validated);

    return response()->json($livre, 200);
}

    
   public function destroy(string $id)
{
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre non trouvé'
        ], 404);
    }

    $livre->delete();

    return response()->json([
        'message' => 'Livre supprimé avec succès'
    ], 200);
}
}
