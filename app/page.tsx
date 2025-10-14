/* eslint-disable @typescript-eslint/no-explicit-any */
import { AppSidebar } from "@/components/app-sidebar";
// import { ChartAreaInteractive } from "@/components/chart-area-interactive"
// import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards";

// import {
//   SidebarInset,
//   SidebarProvider,
// } from "@/components/ui/sidebar"
import { SectionCarousel } from "@/components/section-carousel";
import { HeroCarousel } from "@/components/hero-carousel";
import client, { STRAPI_URL } from "@/lib/strapi";


export default async function Page() {

  const karya = await client.collection('karya-karya').find({
    pagination : {pageSize:10},
    fields: ['slug','Nama','DeskripsiSingkat'], 
    populate: ['CoverKarya','KaryaDigital','GambarBackdrop']
  })
  console.log(karya)
//   {
//   "data": [
//     {
//       "id": 4,
//       "documentId": "vgxniw4ygpe9tqdeh9mbdlx2",
//       "slug": "buku_contoh",
//       "Nama": "Buku Contoh",
//       "DeskripsiSingkat": "Matan Abu Syuja, yang juga dikenal dengan nama Al-Ghayah wa At-Taqrib atau Mukhtashar Abu Syuja, adalah sebuah kitab fikih ringkas yang menjadi salah satu rujukan utama bagi para penuntut ilmu dalam mazhab Syafi'i, terutama di kalangan pesantren di Indonesia.",
//       "CoverKarya": {
//         "id": 16,
//         "documentId": "ximao470bukjcy3b2ak22rw8",
//         "name": "coverمتن أبي شجاع.png",
//         "alternativeText": null,
//         "caption": null,
//         "width": 695,
//         "height": 900,
//         "formats": {
//           "small": {
//             "ext": ".png",
//             "url": "/uploads/small_covermtn_aby_shjae_578c76e96e.png",
//             "hash": "small_covermtn_aby_shjae_578c76e96e",
//             "mime": "image/png",
//             "name": "small_coverمتن أبي شجاع.png",
//             "path": null,
//             "size": 441.59,
//             "width": 386,
//             "height": 500,
//             "sizeInBytes": 441593
//           },
//           "medium": {
//             "ext": ".png",
//             "url": "/uploads/medium_covermtn_aby_shjae_578c76e96e.png",
//             "hash": "medium_covermtn_aby_shjae_578c76e96e",
//             "mime": "image/png",
//             "name": "medium_coverمتن أبي شجاع.png",
//             "path": null,
//             "size": 979.36,
//             "width": 579,
//             "height": 750,
//             "sizeInBytes": 979363
//           },
//           "thumbnail": {
//             "ext": ".png",
//             "url": "/uploads/thumbnail_covermtn_aby_shjae_578c76e96e.png",
//             "hash": "thumbnail_covermtn_aby_shjae_578c76e96e",
//             "mime": "image/png",
//             "name": "thumbnail_coverمتن أبي شجاع.png",
//             "path": null,
//             "size": 43.7,
//             "width": 120,
//             "height": 156,
//             "sizeInBytes": 43699
//           }
//         },
//         "hash": "covermtn_aby_shjae_578c76e96e",
//         "ext": ".png",
//         "mime": "image/png",
//         "size": 474.5,
//         "url": "/uploads/covermtn_aby_shjae_578c76e96e.png",
//         "previewUrl": null,
//         "provider": "local",
//         "provider_metadata": null,
//         "createdAt": "2025-10-13T02:57:37.441Z",
//         "updatedAt": "2025-10-13T02:57:37.441Z",
//         "publishedAt": "2025-10-13T02:57:37.441Z"
//       },
//       "KaryaDigital": {
//         "id": 15,
//         "documentId": "x9fsik0jm7np38qvij3rvx4z",
//         "name": "متن أبي شجاع.pdf",
//         "alternativeText": null,
//         "caption": null,
//         "width": null,
//         "height": null,
//         "formats": null,
//         "hash": "mtn_aby_shjae_558172e95e",
//         "ext": ".pdf",
//         "mime": "application/pdf",
//         "size": 2649.3,
//         "url": "/uploads/mtn_aby_shjae_558172e95e.pdf",
//         "previewUrl": null,
//         "provider": "local",
//         "provider_metadata": null,
//         "createdAt": "2025-10-13T02:57:08.125Z",
//         "updatedAt": "2025-10-13T02:57:08.125Z",
//         "publishedAt": "2025-10-13T02:57:08.126Z"
//       },
//       "GambarBackdrop": {
//         "id": 18,
//         "documentId": "yx9t1bad5mb9g3nn030s77r5",
//         "name": "لاشؤنقمتن أبي شجاعcover.jpg",
//         "alternativeText": null,
//         "caption": null,
//         "width": 1275,
//         "height": 1650,
//         "formats": {
//           "large": {
//             "ext": ".jpg",
//             "url": "/uploads/large_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//             "hash": "large_lashwnqmtn_aby_shjaecover_41af777aca",
//             "mime": "image/jpeg",
//             "name": "large_لاشؤنقمتن أبي شجاعcover.jpg",
//             "path": null,
//             "size": 85.35,
//             "width": 773,
//             "height": 1000,
//             "sizeInBytes": 85352
//           },
//           "small": {
//             "ext": ".jpg",
//             "url": "/uploads/small_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//             "hash": "small_lashwnqmtn_aby_shjaecover_41af777aca",
//             "mime": "image/jpeg",
//             "name": "small_لاشؤنقمتن أبي شجاعcover.jpg",
//             "path": null,
//             "size": 27.82,
//             "width": 386,
//             "height": 500,
//             "sizeInBytes": 27822
//           },
//           "medium": {
//             "ext": ".jpg",
//             "url": "/uploads/medium_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//             "hash": "medium_lashwnqmtn_aby_shjaecover_41af777aca",
//             "mime": "image/jpeg",
//             "name": "medium_لاشؤنقمتن أبي شجاعcover.jpg",
//             "path": null,
//             "size": 54.17,
//             "width": 580,
//             "height": 750,
//             "sizeInBytes": 54172
//           },
//           "thumbnail": {
//             "ext": ".jpg",
//             "url": "/uploads/thumbnail_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//             "hash": "thumbnail_lashwnqmtn_aby_shjaecover_41af777aca",
//             "mime": "image/jpeg",
//             "name": "thumbnail_لاشؤنقمتن أبي شجاعcover.jpg",
//             "path": null,
//             "size": 3.31,
//             "width": 120,
//             "height": 156,
//             "sizeInBytes": 3310
//           }
//         },
//         "hash": "lashwnqmtn_aby_shjaecover_41af777aca",
//         "ext": ".jpg",
//         "mime": "image/jpeg",
//         "size": 181.77,
//         "url": "/uploads/lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//         "previewUrl": null,
//         "provider": "local",
//         "provider_metadata": null,
//         "createdAt": "2025-10-13T03:00:01.576Z",
//         "updatedAt": "2025-10-13T03:01:34.877Z",
//         "publishedAt": "2025-10-13T03:00:01.576Z"
//       }
//     }
//   ],
//   "meta": {
//     "pagination": {
//       "page": 1,
//       "pageSize": 10,
//       "pageCount": 1,
//       "total": 1
//     }
//   }
// }

  const homePage = await client.single('karya-home-page').find()
  console.log(homePage)
//   {
//   "data": {
//     "id": 3,
//     "documentId": "dmmp6x62rbxcb3fd0ehsy708",
//     "KalimatHero": "Selamat Datang",
//     "DeskripsiHero": "Inilah karya-karya siswa SMP IT Insan Taqwa",
//     "createdAt": "2025-10-07T07:31:40.458Z",
//     "updatedAt": "2025-10-13T08:49:39.086Z",
//     "publishedAt": "2025-10-13T08:49:39.094Z"
//   },
//   "meta": {}
// }

  const testimoni = await client.collection("testimoni-testimoni").find({
    pagination : {pageSize:4},
    populate: {
      karya: {
        populate: ["CoverKarya", "KaryaDigital"],
      },
    },
  });
  console.log(testimoni)
//   {
//   "data": [
//     {
//       "id": 2,
//       "documentId": "zzotv2xh7kaamjfu5nebfbxk",
//       "createdAt": "2025-10-07T07:30:33.958Z",
//       "updatedAt": "2025-10-07T07:30:33.958Z",
//       "publishedAt": "2025-10-07T07:30:33.966Z",
//       "NamaPemberiTestimoni": "Imam Al-Khatib As-Syarbini",
//       "PosisiPemberiTestimoni": "(dalam mukadimah kitab syarahnya, Al-Iqna' fi Halli Alfazh Abi Syuja')",
//       "KalimatTestimoni": "Sesungguhnya kitab Mukhtashar yang ditulis oleh Al-Imam Al-'Alim Al-'Allamah Syihabuddin Ahmad bin Al-Husain Al-Ashfahani... adalah sebuah kitab yang kecil ukurannya, namun besar ilmunya (banyak kandungannya), dan tiada tandingannya dalam bidangnya.",
//       "karya": {
//         "id": 4,
//         "documentId": "vgxniw4ygpe9tqdeh9mbdlx2",
//         "Nama": "Buku Contoh",
//         "Pembuat": "Penulis Contoh",
//         "TanggalPembuatan": "2025-09-01",
//         "TipePembuat": "Siswa",
//         "DeskripsiLengkap": "Karya ini ditulis atas permintaan murid-murid dan sahabat-sahabat penulis dengan tujuan untuk menyajikan hukum-hukum fikih secara padat, sistematis, dan mudah dihafal. Meskipun ringkas, Matan Abu Syuja mencakup berbagai bab penting dalam fikih, mulai dari ibadah seperti bersuci (thaharah), salat, zakat, puasa, dan haji, hingga muamalat seperti jual beli, pernikahan, jinayat (hukum pidana), dan jihad.\n\nBahasa yang digunakan dalam kitab ini lugas dan terstruktur dengan baik, menjadikannya sangat cocok bagi pemula yang ingin mempelajari dasar-dasar fikih Syafi'i sebelum mendalami kitab-kitab yang lebih tebal dan mendetail. Karena kemudahan dan kedalaman isinya, Matan Abu Syuja telah banyak diberi penjelasan (syarah) dan komentar (hasyiyah) oleh para ulama generasi setelahnya, yang semakin menunjukkan posisi penting kitab ini dalam tradisi keilmuan Islam.",
//         "DeskripsiSingkat": "Matan Abu Syuja, yang juga dikenal dengan nama Al-Ghayah wa At-Taqrib atau Mukhtashar Abu Syuja, adalah sebuah kitab fikih ringkas yang menjadi salah satu rujukan utama bagi para penuntut ilmu dalam mazhab Syafi'i, terutama di kalangan pesantren di Indonesia.",
//         "createdAt": "2025-10-07T07:25:21.216Z",
//         "updatedAt": "2025-10-13T04:26:00.810Z",
//         "publishedAt": "2025-10-13T04:26:00.847Z",
//         "TipeKarya": "Buku",
//         "slug": "buku_contoh",
//         "CoverKarya": {
//           "id": 16,
//           "documentId": "ximao470bukjcy3b2ak22rw8",
//           "name": "coverمتن أبي شجاع.png",
//           "alternativeText": null,
//           "caption": null,
//           "width": 695,
//           "height": 900,
//           "formats": {
//             "small": {
//               "ext": ".png",
//               "url": "/uploads/small_covermtn_aby_shjae_578c76e96e.png",
//               "hash": "small_covermtn_aby_shjae_578c76e96e",
//               "mime": "image/png",
//               "name": "small_coverمتن أبي شجاع.png",
//               "path": null,
//               "size": 441.59,
//               "width": 386,
//               "height": 500,
//               "sizeInBytes": 441593
//             },
//             "medium": {
//               "ext": ".png",
//               "url": "/uploads/medium_covermtn_aby_shjae_578c76e96e.png",
//               "hash": "medium_covermtn_aby_shjae_578c76e96e",
//               "mime": "image/png",
//               "name": "medium_coverمتن أبي شجاع.png",
//               "path": null,
//               "size": 979.36,
//               "width": 579,
//               "height": 750,
//               "sizeInBytes": 979363
//             },
//             "thumbnail": {
//               "ext": ".png",
//               "url": "/uploads/thumbnail_covermtn_aby_shjae_578c76e96e.png",
//               "hash": "thumbnail_covermtn_aby_shjae_578c76e96e",
//               "mime": "image/png",
//               "name": "thumbnail_coverمتن أبي شجاع.png",
//               "path": null,
//               "size": 43.7,
//               "width": 120,
//               "height": 156,
//               "sizeInBytes": 43699
//             }
//           },
//           "hash": "covermtn_aby_shjae_578c76e96e",
//           "ext": ".png",
//           "mime": "image/png",
//           "size": 474.5,
//           "url": "/uploads/covermtn_aby_shjae_578c76e96e.png",
//           "previewUrl": null,
//           "provider": "local",
//           "provider_metadata": null,
//           "createdAt": "2025-10-13T02:57:37.441Z",
//           "updatedAt": "2025-10-13T02:57:37.441Z",
//           "publishedAt": "2025-10-13T02:57:37.441Z"
//         },
//         "KaryaDigital": {
//           "id": 15,
//           "documentId": "x9fsik0jm7np38qvij3rvx4z",
//           "name": "متن أبي شجاع.pdf",
//           "alternativeText": null,
//           "caption": null,
//           "width": null,
//           "height": null,
//           "formats": null,
//           "hash": "mtn_aby_shjae_558172e95e",
//           "ext": ".pdf",
//           "mime": "application/pdf",
//           "size": 2649.3,
//           "url": "/uploads/mtn_aby_shjae_558172e95e.pdf",
//           "previewUrl": null,
//           "provider": "local",
//           "provider_metadata": null,
//           "createdAt": "2025-10-13T02:57:08.125Z",
//           "updatedAt": "2025-10-13T02:57:08.125Z",
//           "publishedAt": "2025-10-13T02:57:08.126Z"
//         }
//       }
//     },
//     {
//       "id": 4,
//       "documentId": "cllrcj6mfg462i0vynug9z8u",
//       "createdAt": "2025-10-07T07:31:14.337Z",
//       "updatedAt": "2025-10-07T07:31:14.337Z",
//       "publishedAt": "2025-10-07T07:31:14.343Z",
//       "NamaPemberiTestimoni": "Syaikh Muhammad bin Qasim Al-Ghazzi",
//       "PosisiPemberiTestimoni": "(dalam mukadimah kitab syarahnya yang sangat populer, Fath Al-Qarib Al-Mujib)",
//       "KalimatTestimoni": "(Kitab Matan Abu Syuja) merupakan kitab yang menjadi puncak dalam ringkasan dan kerapian susunan, sangat bermanfaat bagi para pemula dan menjadi pengingat bagi yang sudah ahli.",
//       "karya": {
//         "id": 4,
//         "documentId": "vgxniw4ygpe9tqdeh9mbdlx2",
//         "Nama": "Buku Contoh",
//         "Pembuat": "Penulis Contoh",
//         "TanggalPembuatan": "2025-09-01",
//         "TipePembuat": "Siswa",
//         "DeskripsiLengkap": "Karya ini ditulis atas permintaan murid-murid dan sahabat-sahabat penulis dengan tujuan untuk menyajikan hukum-hukum fikih secara padat, sistematis, dan mudah dihafal. Meskipun ringkas, Matan Abu Syuja mencakup berbagai bab penting dalam fikih, mulai dari ibadah seperti bersuci (thaharah), salat, zakat, puasa, dan haji, hingga muamalat seperti jual beli, pernikahan, jinayat (hukum pidana), dan jihad.\n\nBahasa yang digunakan dalam kitab ini lugas dan terstruktur dengan baik, menjadikannya sangat cocok bagi pemula yang ingin mempelajari dasar-dasar fikih Syafi'i sebelum mendalami kitab-kitab yang lebih tebal dan mendetail. Karena kemudahan dan kedalaman isinya, Matan Abu Syuja telah banyak diberi penjelasan (syarah) dan komentar (hasyiyah) oleh para ulama generasi setelahnya, yang semakin menunjukkan posisi penting kitab ini dalam tradisi keilmuan Islam.",
//         "DeskripsiSingkat": "Matan Abu Syuja, yang juga dikenal dengan nama Al-Ghayah wa At-Taqrib atau Mukhtashar Abu Syuja, adalah sebuah kitab fikih ringkas yang menjadi salah satu rujukan utama bagi para penuntut ilmu dalam mazhab Syafi'i, terutama di kalangan pesantren di Indonesia.",
//         "createdAt": "2025-10-07T07:25:21.216Z",
//         "updatedAt": "2025-10-13T04:26:00.810Z",
//         "publishedAt": "2025-10-13T04:26:00.847Z",
//         "TipeKarya": "Buku",
//         "slug": "buku_contoh",
//         "CoverKarya": {
//           "id": 16,
//           "documentId": "ximao470bukjcy3b2ak22rw8",
//           "name": "coverمتن أبي شجاع.png",
//           "alternativeText": null,
//           "caption": null,
//           "width": 695,
//           "height": 900,
//           "formats": {
//             "small": {
//               "ext": ".png",
//               "url": "/uploads/small_covermtn_aby_shjae_578c76e96e.png",
//               "hash": "small_covermtn_aby_shjae_578c76e96e",
//               "mime": "image/png",
//               "name": "small_coverمتن أبي شجاع.png",
//               "path": null,
//               "size": 441.59,
//               "width": 386,
//               "height": 500,
//               "sizeInBytes": 441593
//             },
//             "medium": {
//               "ext": ".png",
//               "url": "/uploads/medium_covermtn_aby_shjae_578c76e96e.png",
//               "hash": "medium_covermtn_aby_shjae_578c76e96e",
//               "mime": "image/png",
//               "name": "medium_coverمتن أبي شجاع.png",
//               "path": null,
//               "size": 979.36,
//               "width": 579,
//               "height": 750,
//               "sizeInBytes": 979363
//             },
//             "thumbnail": {
//               "ext": ".png",
//               "url": "/uploads/thumbnail_covermtn_aby_shjae_578c76e96e.png",
//               "hash": "thumbnail_covermtn_aby_shjae_578c76e96e",
//               "mime": "image/png",
//               "name": "thumbnail_coverمتن أبي شجاع.png",
//               "path": null,
//               "size": 43.7,
//               "width": 120,
//               "height": 156,
//               "sizeInBytes": 43699
//             }
//           },
//           "hash": "covermtn_aby_shjae_578c76e96e",
//           "ext": ".png",
//           "mime": "image/png",
//           "size": 474.5,
//           "url": "/uploads/covermtn_aby_shjae_578c76e96e.png",
//           "previewUrl": null,
//           "provider": "local",
//           "provider_metadata": null,
//           "createdAt": "2025-10-13T02:57:37.441Z",
//           "updatedAt": "2025-10-13T02:57:37.441Z",
//           "publishedAt": "2025-10-13T02:57:37.441Z"
//         },
//         "KaryaDigital": {
//           "id": 15,
//           "documentId": "x9fsik0jm7np38qvij3rvx4z",
//           "name": "متن أبي شجاع.pdf",
//           "alternativeText": null,
//           "caption": null,
//           "width": null,
//           "height": null,
//           "formats": null,
//           "hash": "mtn_aby_shjae_558172e95e",
//           "ext": ".pdf",
//           "mime": "application/pdf",
//           "size": 2649.3,
//           "url": "/uploads/mtn_aby_shjae_558172e95e.pdf",
//           "previewUrl": null,
//           "provider": "local",
//           "provider_metadata": null,
//           "createdAt": "2025-10-13T02:57:08.125Z",
//           "updatedAt": "2025-10-13T02:57:08.125Z",
//           "publishedAt": "2025-10-13T02:57:08.126Z"
//         }
//       }
//     }
//   ],
//   "meta": {
//     "pagination": {
//       "page": 1,
//       "pageSize": 25,
//       "pageCount": 1,
//       "total": 2
//     }
//   }
// }


// 1. Transform the 'karya' data for both carousels
  const formattedKarya = karya.data.map((item: any) => ({
    id: item.id,
    slug: item.slug,
    Nama: item.Nama,
    DeskripsiSingkat: item.DeskripsiSingkat,
    CoverKarya: item.CoverKarya,
    GambarBackdrop: item.GambarBackdrop,
    KaryaDigital: item.KaryaDigital,
  }));

  // 2. Transform the 'homePage' data
  const formattedWelcomeHero = {
    id: homePage.data.id,
    KalimatHero: homePage.data.KalimatHero,
    DeskripsiHero: homePage.data.DeskripsiHero,
  };

  // 3. Transform the 'testimoni' data
  const formattedTestimoni = testimoni.data.map((item: any) => ({
    id: item.id,
    NamaPemberiTestimoni: item.NamaPemberiTestimoni,
    PosisiPemberiTestimoni: item.PosisiPemberiTestimoni,
    KalimatTestimoni: item.KalimatTestimoni,
    karya: item.karya,
  }));

  return (
    // <SidebarProvider
    //   style={
    //     {
    //       "--sidebar-width": "calc(var(--spacing) * 72)",
    //       "--header-height": "calc(var(--spacing) * 12)",
    //     } as React.CSSProperties
    //   }
    // >
    //   <AppSidebar variant="inset" />
    //   <SidebarInset>
    //     <SiteHeader />
    //     <div className="flex flex-1 flex-col">
    //       <div className="@container/main flex flex-1 flex-col gap-2">
    //         <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
    //           <HeroCarousel />

    //           <SectionCarousel/>

    //           <SectionCards />
    //         </div>
    //       </div>
    //     </div>
    //   </SidebarInset>
    // </SidebarProvider>
    <div>
      <main className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <HeroCarousel
              karyaCarousel={formattedKarya.slice(0, 4)} 
              welcomeHero={formattedWelcomeHero}
            />
            <SectionCarousel
              karyaCarousel={formattedKarya} 
            />
            <SectionCards
              testimoni={formattedTestimoni} 
            />
          </div>
        </div>
      </main>
    </div>
  );
  
}
