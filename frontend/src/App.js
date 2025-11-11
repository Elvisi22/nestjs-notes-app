import { useEffect, useState } from 'react';
import api from './api';

function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });
  const [editId, setEditId] = useState(null);

  const fetchNotes = async () => {
    const res = await api.get('/notes');
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await api.patch(`/notes/${editId}`, form);
    } else {
      await api.post('/notes', form);
    }
    setForm({ title: '', content: '' });
    setEditId(null);
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  const handleEdit = (note) => {
    setForm({ title: note.title, content: note.content });
    setEditId(note.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">📝 Notes App</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Note title..."
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Write your note..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
            rows="4"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className={`w-full py-3 rounded-lg text-white font-semibold transition ${
              editId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            {editId ? 'Update Note' : 'Add Note'}
          </button>
        </form>
      </div>

      <div className="w-full max-w-2xl mt-8 space-y-4">
        {notes.map((note) => (
          <div key={note.id} className="bg-white shadow-md rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold text-gray-800">{note.title}</h3>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded-md"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md"
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
            <p className="text-gray-400 text-sm mt-2">Last updated: {new Date(note.updatedAt).toLocaleString()}</p>
          </div>
        ))}

        {notes.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No notes yet — create your first one above!</p>
        )}
      </div>
    </div>
  );
}

export default App;
