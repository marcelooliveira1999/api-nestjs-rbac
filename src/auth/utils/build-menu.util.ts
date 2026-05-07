import { Screen } from '../../screen/entities/screen.entity';
import { ScreenMenu } from '../interfaces/screen-menu.interface';

export function buildMenu(
  screens: Screen[],
  userPermissions: string[]
): (ScreenMenu | null)[] {
  return screens
    .map((screen): ScreenMenu | null => {
      const hasPermission =
        screen.permissions.length === 0 ||
        screen.permissions.some((p) => userPermissions.includes(p.code));

      const children = buildMenu(screen.children || [], userPermissions);
      if (!hasPermission && children.length === 0) return null;

      return {
        label: screen.label,
        route: screen.route,
        icon: screen.icon,
        children
      };
    })
    .filter(Boolean);
}
