import app from './app';
import ip from 'ip'

app.listen(3333, () => console.log(
  `---------------------------------------------------------------------------
      Dock-service-API esta rodando! Acesse uma das URL's: 
      Local: http://localhost:3333
      Externo: http://${ip.address()}:3333
---------------------------------------------------------------------------`))
 // 