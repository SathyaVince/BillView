
import { useEffect, useState, useMemo } from "react";
import { DataGrid, GridColDef } from '@mui/x-data-grid';


export default function FavouredBillComponent() {


  const [favouredBill, setFavouredBills] = useState(JSON.parse(localStorage.getItem("favouredBillList")));
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  const paginatedFavouredBills = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return favouredBill.slice(start, start + paginationModel.pageSize);
  }, [favouredBill,paginationModel]);

  // useEffect(() => {
  //   console.log('favouredBill', favouredBill);
  // }, [favouredBill, paginationModel])



  const handlePageChange = (newPage: number) => {
    setPaginationModel({ page: newPage, pageSize: paginationModel.pageSize })
  };

  const columns: GridColDef[] = [
    {
      field: 'billNo',
      headerName: 'Bill No',
      type: 'number',
      width: 100,
      sortable: true,
      disableColumnMenu: false,
    },
    {
      field: 'billType',
      headerName: 'Bill Type',
      type: 'string',
      width: 150,
      disableColumnMenu: false,

    },
    {
      field: 'status',
      headerName: 'Bill Status',
      width: 150,
      disableColumnMenu: true,
    },
    {
      field: 'sponsor',
      headerName: 'Sponsors',
      type: 'string',
      width: 500,
      flex: 1,
      disableColumnMenu: true,

      valueGetter: (value, row) =>
        row?.sponsors?.map((x: any) => x.sponsor?.as.showAs ?? x.sponsor?.by.showAs ?? "").join(',')
    },


  ];

  return (
    <div>
      <div data-testid="favoured-title"> Favourited Bills</div>
      {favouredBill && favouredBill.length > 0 &&
        <DataGrid
          rows={paginatedFavouredBills}
          columns={columns}
          getRowId={(row) => row.id}
          pagination
          paginationMode="server"
          rowCount={favouredBill.length}
          paginationModel={paginationModel}
          onPaginationModelChange={(model) => {
            setPaginationModel(model);
            handlePageChange(model.page);

          }}
          pageSizeOptions={[5]}
        />
      }
    </div >
  );


}