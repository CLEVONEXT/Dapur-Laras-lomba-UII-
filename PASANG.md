# Cara memasang
1. `npm i motion` (React + Vite + Tailwind sudah ada di project Anda).
2. Salin isi `src/components/splash` dan `src/assets` ke project Anda.
3. Di `App.jsx`, tambahkan splash di samping homepage tanpa mengubah isinya:

```jsx
import SplashScreen from "./components/splash/SplashScreen";

// di dalam return:
<>
  <SplashScreen />
  {/* homepage Anda yang sudah ada */}
</>
```

Untuk memutar ulang saat testing: `sessionStorage.removeItem("dapurLarasIntroSeen")` lalu refresh.
