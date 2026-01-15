import { create } from "zustand";
import { persist } from "zustand/middleware";

const numberStore = create(
   persist(
      (set, get) => ({
         //데이터
         number: 0,
         
         //함수 - 데이터를 변경하는 함수
         increase: () => {
            set({number:get().number + 1});
         },

         decrease: () => {
            set({number:get().number - 1});
         }
      }),
      {
         name: "number-storage", // localStorage key 이름
      }
   )
);
  


export default numberStore;