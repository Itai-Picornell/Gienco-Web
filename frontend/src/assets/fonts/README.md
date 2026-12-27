# Fonts

The website serves its own fonts, so it does not call Google and the browser downloads about 50 KB instead of 1.2 MB.

| File | Font | License |
| --- | --- | --- |
| `bebas-neue-latin.woff2` | Bebas Neue, Latin characters | SIL Open Font License 1.1 |
| `roboto-latin.woff2` | Roboto 400 to 700, Latin characters | SIL Open Font License 1.1 |
| `material-symbols-subset.woff2` | Material Symbols Outlined, only the icons in use | Apache License 2.0 |

## Add an icon

1. Add its name to `icon_names` in this address, in alphabetical order, and open it in a browser. The list shows the icons that the file has today:

   ```
   https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,1,0&icon_names=add,arrow_back,arrow_forward,check,check_circle,close,delete,error,expand_more,login,logout,menu,music_note,pause,person,play_arrow,refresh,remove,shopping_bag,shopping_cart,storefront,visibility,visibility_off&display=block
   ```

2. Download the `woff2` file that it shows and replace `material-symbols-subset.woff2`.
3. Use it with `<AppIcon name="new_icon" />`.
