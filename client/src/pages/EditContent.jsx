import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const EditContent = ({ isEdit }) => {
  const [formData, setFormData] = useState({ title: '', body: '' });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (isEdit) {
      axiosInstance.get(`/content/${id}`).then(({ data }) => {
        setFormData({ title: data.title, body: data.body });
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axiosInstance.put(`/content/${id}`, formData);
      } else {
        await axiosInstance.post('/content', formData);
      }
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || "Save failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEdit ? 'Edit Item' : 'Create Item'}</h2>
      <input 
        value={formData.title} 
        onChange={(e) => setFormData({...formData, title: e.target.value})} 
        placeholder="Title" required 
      />
      <textarea 
        value={formData.body} 
        onChange={(e) => setFormData({...formData, body: e.target.value})} 
        placeholder="Body" 
      />
      <button type="submit">Save</button>
    </form>
  );
};

export default EditContent;