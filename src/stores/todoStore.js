import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios from "axios";

const todoStore = create(
   persist(
      (set, get) => ({
         todo:null,
         todos:[],


         getTodos: async () => {
            const response = await axios.get(`https://jsonplaceholder.typicode.com/todos`);
            set({todos:response.data});
         },


         getTodo: async (id) => {
            const response = await axios.get(`https://jsonplaceholder.typicode.com/todos/${id}`);
            set({todo:response.data});
         },
         
      }),
      {
         name: "todo-storage", // localStorage key 이름
      }
   )
);
  


export default todoStore;