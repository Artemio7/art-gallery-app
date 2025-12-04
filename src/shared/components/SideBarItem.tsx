import type { MouseEventHandler } from 'react';
import { NavLink, useLocation } from 'react-router';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

import type { CustomItem } from '../../types/custom-item';

interface Props extends CustomItem {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export const SideBarItem = ({
  icon,
  onClick,
  path,
  subtitle,
  title,
}: Props) => {
  const { pathname } = useLocation();
  const isActive = pathname === path;

  return (
    <Link component={NavLink} to={path} onClick={onClick}>
      <ListItem
        divider
        className="animate__animated animate__fadeIn"
        disablePadding
      >
        <ListItemButton selected={isActive}>
          <ListItemAvatar>
            <Avatar sx={{ backgroundColor: 'secondary.main' }}>{icon}</Avatar>
          </ListItemAvatar>

          <Grid>
            <ListItemText primary={title} />
            <ListItemText secondary={subtitle} />
          </Grid>
        </ListItemButton>
      </ListItem>
    </Link>
  );
};
