import { create } from "zustand";
import Axios from "axios";

type BillState = {
  bills: BillStore[];
  getBillsInfo: (page: number, pageSize: number, billType) => void;
  isLoading: boolean;
  isError: string | null;
  resultsCount: number;
};

type BillStore = {
  bill: {
    billNo: number;
    billType: string;
    billStatus: string;
    sponsors: sponsorlist[];
  };
};
type sponsorlist = {
  sponsor: {
    as: { showAs: string | null };
    by: { showAs: string | null };
  };
  isPrimary: boolean;
};

export const useBillStore = create<BillState>()((set) => ({
  isLoading: false,
  isError: null,
  bills: [],
  resultsCount: 0,

  getBillsInfo: async (page: number, pageSize: number, filtermodel) => {
    set({ isLoading: true, isError: null });
 console.log(filtermodel)
    const filtervalue = filtermodel.filterValue !== undefined || null ? (filtermodel.filterField  === "billType"  ? "bill_type=" + filtermodel.filterValue : filtermodel.filterField === "status" ?"bill_status=" + filtermodel.filterValue :""):"";

    const url = `https://api.oireachtas.ie/v1/legislation?${filtervalue}&skip=${page * pageSize}&limit=${pageSize}`;
    console.log(url);
    await Axios.get(url)
      .then((response) => {
        set({
          bills: response.data.results,
          resultsCount: response.data.head.counts.resultCount ?? 0,
          isLoading: false,
        });
      })
      .catch((err) => {
        set({ isError: err });
      });
  },
}));

