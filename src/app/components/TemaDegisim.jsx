"use client" //useStatae ve useEffect olduğudan
import React, { useEffect, useState } from 'react'
import { CiDark, CiLight } from 'react-icons/ci'
import { useTheme } from 'next-themes' //temayı kontrol etmeyi sağlar.

const TemaDegisim = () => {
  const [hazir, setHazir] = useState(false) // component yüklendi mi?
  const { systemTheme, theme, setTheme } = useTheme() //Temayı yönetir (light, dark, system)


  useEffect(() => {
    setHazir(true)  // İlk yüklemede "true" yapılıyor
  }, [])


  //Kullanıcının seçtiği tema, “system” se aktifTema=sistemTemasi
  //değilse yani light veya dark seçmişse aktifTema=tema olur.
  const aktifTema =
    theme === "system" ? systemTheme   // cihazdan al
                      : theme   // kullanıcının seçtiği değeri al


  return (
    <button
      type="button"
      aria-label="Tema değiştir"
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800 shadow-sm transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
      onClick={() => {
        if (!hazir) return;
        setTheme(aktifTema === "dark" ? "light" : "dark");
      }}
    >
      {
        hazir && (
          aktifTema === "dark"
            ? <CiLight size={22} />
            : <CiDark size={22} />
        )
      }
    </button>
  )
}

export default TemaDegisim


/*
🎯 Neden hazir kontrolü yapılıyor?
Next.js'de tema bilgisi sadece istemcide bilinir. Eğer sunucuda erişmeye çalışırsan hatalı render olur.
Bu yüzden önce sayfa yüklendikten sonra (hazir olduktan sonra) tema bilgisine erişiyoruz.
Yani tarayıcı yüklendiğinde sistemde temaya bakıyoruz ona göre değiştiriyoruz
*/