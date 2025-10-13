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
  console.log(karya.data)

  const homePage = await client.single('karya-home-page').find()
  console.log(homePage.data)

  const testimoni = await client.collection("testimoni-testimoni").find({
    populate: {
      karya: {
        populate: ["CoverKarya", "KaryaDigital"],
      },
    },
  });
  console.log(testimoni)

  // 1. Transform the array data first
const formattedKarya = karya.data.slice(0, 4);

// 2. Transform the single object data
const formattedWelcomeHero = homePage.data;


  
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
              karyaCarousel={formattedKarya}
              welcomeHero={formattedWelcomeHero}
            />
            <SectionCarousel 
              karyaCarousel = {karya.data}
            />
            <SectionCards 
              testimoni = {testimoni.data}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
