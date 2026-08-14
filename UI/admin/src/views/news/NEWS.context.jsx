import React, { createContext, useContext, useEffect, useState } from 'react';
import propTypes from 'prop-types';
import { useApi } from '../../api/hooks';
import { getNews, createNews, editNews } from '../../api/news.api';

const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [newsList, setNewsList] = useState([]);
  const [editData, setEditData] = useState(null);

  const { data, status, exec } = useApi(getNews);
  const createNewsAPI = useApi(createNews);
  const editNewsAPI = useApi(editNews);

  const [drawerState, setDrawerState] = useState({
    isOpen: false,
    mode: 'create',
  });

  // ✅ Update list when API returns data
  useEffect(() => {
    console.log("API RESPONSE:", data);

    if (data && data.data) {
      setNewsList(data.data.data || []);
    }
  }, [data]);

  // ✅ Load news
  const loadNews = () => {
    exec({ limit: 1000 });
  };

  // ✅ Load on mount
  useEffect(() => {
    loadNews();
  }, []);

  const actions = {
    openCreateDrawer: () => {
      setDrawerState({ isOpen: true, mode: 'create' });
    },

    openEditDrawer: (item) => {
      setDrawerState({ isOpen: true, mode: 'edit' });
      setEditData(item);
    },

    closeDrawer: () => {
      setDrawerState((prev) => ({ ...prev, isOpen: false }));
    },

    // ✅ CREATE NEWS
    createNews: async (payload) => {
      try {
        console.log("SENDING:", payload);

        const res = await createNewsAPI.exec(payload);

        console.log("CREATE RESPONSE:", res);

        loadNews(); // refresh list
      } catch (err) {
        console.error("CREATE ERROR:", err);
      }
    },

    // ✅ EDIT NEWS
    editNews: async (payload) => {
      try {
        console.log("EDITING:", payload);

        const res = await editNewsAPI.exec(payload);

        console.log("EDIT RESPONSE:", res);

        loadNews(); // refresh list
      } catch (err) {
        console.error("EDIT ERROR:", err);
      }
    },
  };

  const states = {
    drawerState,
    editData,
  };

  return (
    <NewsContext.Provider
      value={{
        newsList,
        actions,
        states,
        data,
        status,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

NewsProvider.propTypes = {
  children: propTypes.node.isRequired,
};

export const useNews = () => useContext(NewsContext);