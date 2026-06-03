import { Box, Modal, Button, TextField } from "@mui/material"


export const ModalContact = (openModal: boolean, setOpenModal: React.Dispatch<React.SetStateAction<boolean>>) =>{


    return(
        <Modal
        open={openModal}
        onClose={()=>setOpenModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{ width: 400, height:400 }}>
        <TextField id="outlined-basic" label="Outlined" variant="outlined" />
        <TextField id="outlined-basic" label="Outlined" variant="outlined" />
          <Button onClick={()=>setOpenModal(false)}>Close</Button>
        </Box>
      </Modal>
      );
}