# EGC Pythons

Demo estático del catálogo, con fotografías de referencia y datos de exhibición simulados. No requiere dependencias externas ni credenciales.

Desde la raíz del repositorio, inicia el servidor con:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Abre la portada en el puerto 3000. El catálogo filtra por morfo o código, sexo y estado. Cada tarjeta enlaza a una ficha propia. Los datos del demo están en `catalog.js`.
