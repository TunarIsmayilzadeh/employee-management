import { createAsyncThunk } from "@reduxjs/toolkit";
import apiEndpoints from "../config/apiEndpoints";
import axios from "axios";

export const fetchTable = createAsyncThunk("fetchTable", async()=>{
    const res = await axios.get(apiEndpoints.table.get);

    return res.data;
});


export const fetchOneTable = createAsyncThunk("fetchOneTable", async (id) => {
  const res = await axios.get(apiEndpoints.table.getOne(id));
  return res.data;
});


export const createTable = createAsyncThunk("createTable", async (newData) => {
  const res = await axios.post(apiEndpoints.table.create, newData);
  return res.data;
});


export const updateTable = createAsyncThunk("updateTable", async ({ id, updatedData }) => {
  const res = await axios.put(apiEndpoints.table.update(id), updatedData);
  return res.data;
});


export const deleteTable = createAsyncThunk("deleteTable", async (id) => {
  await axios.delete(apiEndpoints.table.delete(id));
  return id; 
});