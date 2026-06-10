import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import ItemCard from './ItemCard';
import { ShoppingBasket } from 'lucide-react';

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'grocery_items'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const itemsData = [];
      querySnapshot.forEach((doc) => {
        itemsData.push({ id: doc.id, ...doc.data() });
      });
      setItems(itemsData);
      setLoading(false);
    }, (error) => {
      console.error("Erro ao buscar itens: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="empty-state">Carregando sua lista...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="glass-panel empty-state">
        <ShoppingBasket size={48} />
        <p>Sua lista de compras está vazia.</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Adicione itens no formulário ao lado.</p>
      </div>
    );
  }

  return (
    <div className="list-container">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
