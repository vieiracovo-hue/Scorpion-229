import { useQRStore } from '../../store/useQRStore';
import { db, collection, query, where, orderBy, onSnapshot, deleteDoc, doc, handleFirestoreError, OperationType } from '../../lib/firebase';
import { useEffect } from 'react';
import { Trash2, ExternalLink, Clock } from 'lucide-react';
import { Button } from '../atoms/Button';

export const HistoryList = () => {
  const { user, history, setHistory, setData } = useQRStore();

  useEffect(() => {
    if (!user) {
      setHistory([]);
      return;
    }

    const q = query(
      collection(db, 'history'),
      where('uid', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      setHistory(items);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'history');
    });

    return () => unsubscribe();
  }, [user, setHistory]);

  const deleteItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'history', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `history/${id}`);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-zinc-500">
        <Clock size={18} />
        <h2 className="text-sm font-semibold uppercase tracking-wider">Your History</h2>
      </div>

      {history.length === 0 ? (
        <div className="p-8 text-center border-2 border-dashed border-zinc-100 dark:border-zinc-900 rounded-2xl">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">No history yet. Generate and save some QR codes!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {history.map((item) => (
            <div key={item.id} className="group p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="space-y-1">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 uppercase">
                    {item.type}
                  </span>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    {item.createdAt?.toDate().toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" onClick={() => setData(item.data)} className="h-8 w-8 p-0">
                    <ExternalLink size={14} />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => deleteItem(item.id)} className="h-8 w-8 p-0 text-red-500 hover:text-red-600">
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
              <p className="text-sm font-medium truncate text-zinc-700 dark:text-zinc-300">{item.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
