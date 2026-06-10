import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { PlusCircle } from 'lucide-react';

export default function ItemForm() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [quantity, setQuantity] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'Alimentos',
    'Limpeza',
    'Higiene',
    'Bebidas',
    'Frios e Laticínios',
    'Açougue',
    'Padaria',
    'Outros'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !category || !quantity) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'grocery_items'), {
        name,
        category,
        quantity: Number(quantity),
        completed: false,
        createdAt: serverTimestamp()
      });
      
      setName('');
      setCategory('');
      setQuantity('');
    } catch (error) {
      console.error("Erro ao adicionar item: ", error);
      alert("Ocorreu um erro ao adicionar o item.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel form-container">
      <h2>Adicionar Item</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Mercadoria</label>
          <input 
            type="text" 
            id="name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Ex: Arroz, Detergente..."
            required 
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="category">Categoria</label>
          <select 
            id="category" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="" disabled>Selecione uma categoria</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantidade</label>
          <input 
            type="number" 
            id="quantity" 
            value={quantity} 
            onChange={(e) => setQuantity(e.target.value)} 
            placeholder="Ex: 2"
            min="1"
            required 
          />
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          <PlusCircle size={20} />
          {isSubmitting ? 'Adicionando...' : 'Adicionar à Lista'}
        </button>
      </form>
    </div>
  );
}
