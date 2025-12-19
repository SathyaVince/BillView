
import { useEffect, useState, useMemo } from "react";
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { DataGrid, GridColDef, getGridStringOperators } from '@mui/x-data-grid';
import "./dashboard.css";
import { useBillStore } from "./store/billStore.ts";
import ModelComponent from "./modelComponent.tsx";
import IconButton from "@mui/material/IconButton";
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';

export default function BillTableComponent() {


  const favaouredResult = localStorage.getItem("favouredBillList") ? JSON.parse(localStorage.getItem("favouredBillList")) : "";
  const [filterValue, setFilterValue] = useState({filterField:'', filterValue:'' });
  const [selectedRowValue, setSelectedrowValue] = useState({});
  const [favouredBill, setFavouredBills] = useState(favaouredResult ? favaouredResult : []);


  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 100,
  });

  const { bills, isLoading, isError, getBillsInfo, resultsCount } = useBillStore();

  useEffect(() => {
    getBillsInfo(paginationModel.page, paginationModel.pageSize, filterValue);
    // return(()=>{
    //    localStorage.clear();
    // })
  }, [getBillsInfo, paginationModel, filterValue])

  useEffect(() => {
    favouredBill && favouredBill.length > 0 &&
      localStorage.setItem("favouredBillList", JSON.stringify(favouredBill));
  }, [bills, favouredBill]);

  const rows = useMemo(() =>
    bills
      .filter((x) => x.bill.billNo != null)
      .map((x) => ({ id: x.bill.billNo, ...x.bill })),
    [bills]
  );


  const handlePageChange = (newPage: number) => {
    setPaginationModel({ page: newPage, pageSize: paginationModel.pageSize })
  };

  const handleFilterChange = (param) => {
    setFilterValue({filterField: param?.items[0]?.field , filterValue: param?.items[0]?.value});
  };

  const handleFavouriteBillClick = (param) => {

    favouredBill && favouredBill.find((x) => x.billNo === param.row.billNo) ?
      setFavouredBills(
        favouredBill && favouredBill.filter(a =>
          a?.billNo !== param.row.billNo)
      ) :
      setFavouredBills([...favouredBill, param.row]);



  }

  const isFavourite = (id: number) => {
    favouredBill.some((b) => b.id === id);
  }

  const mockServerCall = (favouredBill) => {
    return (
      //api call to post favouredbill to server.
      console.log(" The request to favourite a bill was dispatched to the server")
    )
  }

  const columns: GridColDef[] = [
    {
      field: '',
      headerName: 'Favourite Icon',
      width: 60,
      sortable: false,
      disableColumnMenu: false,
      filterable: false,
      renderCell: (param) => {
        return (
          <IconButton aria-label="Favourite Icon" onClick={(e) => {
            e.stopPropagation(); // 
            handleFavouriteBillClick(param)
            mockServerCall(favouredBill)
          }}>
            {favouredBill && favouredBill.length > 0 && favouredBill.find((x) => x.billNo === param.row.billNo) ? <StarIcon color="warning" /> : <StarBorderIcon />}
          </IconButton>
        )

      }
    },
    {
      field: 'billNo',
      headerName: 'Bill No',
      type: 'number',
      width: 100,
      disableColumnMenu: true,
      filterable: false,
    },
    {
      field: 'billType',
      headerName: 'Bill Type',
      type: 'string',
      width: 150,
      filterable: true,
      disableColumnMenu: false,
      hideable: false,
      filterOperators: getGridStringOperators().filter(
        (op) => op.value === 'contains'
      ),
    },
    {
      field: 'status',
      headerName: 'Bill Status',
      width: 150,
       filterable: true,
      disableColumnMenu: false,
      hideable: false,
      filterOperators: getGridStringOperators().filter(
        (op) => op.value === 'contains'
      ),
    },
    {
      field: 'sponsor',
      headerName: 'Sponsors',
      type: 'string',
      width: 500,
      flex: 1,
      disableColumnMenu: true,
      filterable: false,
      valueGetter: (value, row) =>
        row?.sponsors?.map((x: any) => x.sponsor?.as.showAs ?? x.sponsor?.by.showAs ?? "").join(',')

    },


  ];
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleModelClick = (rowParamData: any) => {
    setSelectedrowValue(rowParamData);
    handleOpen();
  }
  return (
    <div>
      {isError ? (
        <div className="alert">
          isError
        </div>
      ) :

    
     ( <div className="bill-grid-wrapper">

        <DataGrid className="dataGrid"
          rows={rows ?? []}
          columns={columns}
          loading={isLoading}
          getRowClassName={(params) =>
            isFavourite(params.row.id) ? "favourite-row" : ""
          }
          onRowClick={(params, event) => {
            handleModelClick(params.row);
          }}
          pagination
          paginationMode="server"
          rowCount={resultsCount}
          paginationModel={paginationModel}
          onPaginationModelChange={(model) => {
            setPaginationModel(model);
            handlePageChange(model.page);

          }}
          disableColumnSorting
          pageSizeOptions={[100]}
          filterMode="server"
          onFilterModelChange={(model) => {
            handleFilterChange(model )
          }}
          disableColumnSelector
        />

      </div>
     )}
      <div>
        <Modal
          open={open}
          onClose={handleClose}
        >
          <Box className="modalBox">
            <ModelComponent rowParam={selectedRowValue} />
          </Box>
        </Modal>
      </div>
     
    </div>
        
  )

}




