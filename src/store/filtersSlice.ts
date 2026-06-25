import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IncidentFilters } from "../types/incident";

interface FiltersState {
  incidents: IncidentFilters;
}

const initialState: FiltersState = {
  incidents: {},
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setIncidentFilters(state, action: PayloadAction<IncidentFilters>) {
      state.incidents = action.payload;
    },
    clearIncidentFilters(state) {
      state.incidents = {};
    },
  },
});

export const { setIncidentFilters, clearIncidentFilters } = filtersSlice.actions;
export default filtersSlice.reducer;