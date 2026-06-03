import { Box, Typography, Avatar, Modal, Button } from '@mui/material';
import {useState} from 'react';
import { SystemStyleObject, Theme } from '@mui/system';

import { Card } from '@components/atoms';
import { IContact } from 'react-coding-interview-shared/models';
import { ModalContact } from '@components/atoms/modal';

export interface IContactCardProps {
  person: IContact;
  sx?: SystemStyleObject<Theme>;
}

export const ContactCard: React.FC<IContactCardProps> = ({
  person: { name, email },
  sx,
}) => {

  const [openModal, setOpenModal] = useState(false);

  return (
    <Card onClick={()=>setOpenModal(true)} sx={sx}>
      <ModalContact openModal={openModal} setOpenModal={setOpenModal}/>

      <Box display="flex" flexDirection="column" alignItems="center">
        <Avatar />
        <Box textAlign="center" mt={2}>
          <Typography variant="subtitle1" lineHeight="1rem">
            {name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {email}
          </Typography>
        </Box>
      </Box>
    </Card>
  );
};
