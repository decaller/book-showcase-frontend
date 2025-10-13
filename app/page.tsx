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
              karyaCarousel = {karya.data.slice(0,4)}
              welcomeHero = {homePage.data}
            />
            {/* <SectionCarousel /> */}
            {/* <SectionCards /> */}
          </div>
        </div>
      </main>
    </div>
  );
}
