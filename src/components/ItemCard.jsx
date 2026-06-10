import { doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Trash2, CheckCircle, Package, Hash, Tag } from 'lucide-react';

export default function ItemCard({ item }) {
  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, 'grocery_items', item.id));
    } catch (error) {
      console.error("Erro ao deletar item:", error);
    }
  };

  const toggleCompleted = async () => {
    try {
      await updateDoc(doc(db, 'grocery_items', item.id), {
        completed: !item.completed
      });
    } catch (error) {
      console.error("Erro ao atualizar item:", error);
    }
  };

  return (
    <div className="glass-panel item-card" style={{ opacity: item.completed ? 0.6 : 1 }}>
      <div className="item-info">
        <span className="item-name" style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
          {item.name}
        </span>
        <div className="item-meta">
          <span className="item-category">
            <Tag size={12} />
            {item.category}
          </span>
          <span className="item-quantity">
            <Hash size={12} />
            Qtd: {item.quantity}
          </span>
        </div>
      </div>
      
      <div className="item-actions">
        <button 
          onClick={toggleCompleted} 
          className="action-btn"
          style={{ backgroundColor: item.completed ? 'var(--success)' : 'transparent', border: '1px solid var(--success)', color: item.completed ? 'white' : 'var(--success)' }}
          title={item.completed ? "Desmarcar" : "Marcar como comprado"}
        >
          <CheckCircle size={18} />
        </button>
        <button 
          onClick={handleDelete} 
          className="action-btn danger-btn"
          title="Excluir item"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
