import { NavLink } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';

import { useAppDispatch } from '../../store/reduxHooks';
import { startLogout } from '../../store/auth';
import { setActiveProject } from '../../projects/store';
import { toggleSideBar } from '../../store/ui';
import Stack from '@mui/material/Stack';

interface Props {
  drawerWidth?: number;
}

export const NavBar = ({ drawerWidth }: Props) => {
  const dispatch = useAppDispatch();

  const handleOpenSideBar = () => {
    dispatch(toggleSideBar());
  };

  const handleActiveProject = () => {
    dispatch(setActiveProject(null));
  };

  const handleLogout = () => {
    dispatch(startLogout());
  };

  return (
    <AppBar
      sx={{
        width: { md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
      }}
    >
      <Toolbar>
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              sx={{ color: 'white', display: { md: 'none' } }}
              onClick={handleOpenSideBar}
            >
              <MenuIcon />
            </IconButton>

            <Link
              component={NavLink}
              to="/projects"
              onClick={handleActiveProject}
              variant="h6"
              sx={{ color: 'white' }}
            >
              Art Gallery
            </Link>
          </Box>

          <IconButton color="error" onClick={handleLogout}>
            <LogoutOutlined />
          </IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
