import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import type { CustomItem } from '../../types/custom-item';

import { SideBarItem } from './SideBarItem';
import { useAppDispatch, useAppSelector } from '../../store/reduxHooks';
import { toggleSideBar } from '../../store/ui';

interface Props {
  title?: string;
  items?: CustomItem[];
  drawerWidth?: number;
}

export const SideBar = ({ title = '', items, drawerWidth = 250 }: Props) => {
  const matches = useMediaQuery(({ breakpoints }) => breakpoints.up('md'));
  const { isSideBarOpen } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();

  const handleCloseSideBar = () => {
    dispatch(toggleSideBar());
  };

  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: 0 }}>
      <Drawer
        variant={matches ? 'permanent' : 'temporary'}
        open={matches || isSideBarOpen}
        onClose={handleCloseSideBar}
        sx={{
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ width: '100%' }}>
            {title}
          </Typography>
        </Toolbar>

        <Divider />

        <List>
          {items?.map((item) => (
            <SideBarItem
              key={item.path}
              onClick={handleCloseSideBar}
              {...item}
            />
          ))}
        </List>
      </Drawer>
    </Box>
  );
};
