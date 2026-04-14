/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      // Pagination: sending 'page' and 'limit' to backend
      const { data } = await axiosInstance.get(`/content?page=${page}&limit=5`);
      setItems(data.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching data");
    }
    setLoading(false);
  }, [page]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axiosInstance.delete(`/content/${id}`);
        fetchItems(); // UI updates after deletion
      } catch {
        alert("Delete failed");
      }
    }
  };

  return (
    <div>
      <h1>My Content</h1>
      <Link to="/create">Add New Item</Link>
      
      {loading ? <p>Loading...</p> : (
        <ul>
          {items.map(item => (
            <li key={item._id}>
              {item.title} 
              <Link to={`/edit/${item._id}`}>Edit</Link>
              <button onClick={() => handleDelete(item._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination Controls */}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <span> Page {page} </span>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
};

export default Dashboard;