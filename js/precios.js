const ofertas = [
  {
    "group": "cpu-0",
    "store": "Compra Gamer",
    "model": "Procesador AMD Ryzen 5 4500 + Wraith Stealth Cooler AM4",
    "url": "https://compragamer.com/producto/Procesador_AMD_Ryzen_5_4500_Wraith_Stealth_Cooler_AM4_13604?cate=27",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/13604/",
    "price": 155650,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-0",
    "store": "Maximus",
    "model": "Micro AMD Ryzen 5 4500 4.1 Ghz AM4",
    "url": "https://www.maximus.com.ar/Producto/Micro-AMD-Ryzen-5-4500-41-Ghz-AM4/ITEM%3D11324/maximus.aspx?PN=100-1000000644BOX",
    "source": "https://seguimientogamer.com.ar/producto/maximus/11324/",
    "price": 170532,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-3",
    "store": "Compra Gamer",
    "model": "Procesador AMD Ryzen 7 5700G 4.6GHz Turbo AM4 + Wraith Stealth Cooler",
    "url": "https://compragamer.com/producto/Procesador_AMD_Ryzen_7_5700G_4_6GHz_Turbo_AM4_Wraith_Stealth_Cooler_12369?cate=27",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/12369/",
    "price": 375265,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-4",
    "store": "Compra Gamer",
    "model": "Procesador AMD Ryzen 5 7600 5.1GHz Turbo AM5 + Wraith Stealth Cooler",
    "url": "https://compragamer.com/producto/Procesador_AMD_Ryzen_5_7600_5_1GHz_Turbo_AM5_Wraith_Stealth_Cooler_14309?cate=27",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/14309/",
    "price": 364177,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-4",
    "store": "Maximus",
    "model": "Micro AMD Ryzen 5 7600 5.1 Ghz AM5",
    "url": "https://www.maximus.com.ar/Producto/Micro-AMD-Ryzen-5-7600-51-Ghz-AM5/ITEM%3D12354/maximus.aspx?PN=100-100001015BOX",
    "source": "https://seguimientogamer.com.ar/producto/maximus/12354/",
    "price": 448852,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-7",
    "store": "Maximus",
    "model": "Micro Intel I5-12400F 4.4 Ghz 18Mb S.1700",
    "url": "https://www.maximus.com.ar/Producto/Micro-Intel-I5-12400F-44-Ghz-18Mb-S1700/ITEM%3D10102/maximus.aspx?PN=BX8071512400F",
    "source": "https://seguimientogamer.com.ar/producto/maximus/10102/",
    "price": 315046,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-8",
    "store": "Maximus",
    "model": "Micro Intel I5-14400F 4.7Ghz 20Mb S.1700 - Tray Sin Cooler",
    "url": "https://www.maximus.com.ar/Producto/Micro-Intel-I5-14400F-47Ghz-20Mb-S1700---Tray-Sin-Cooler/ITEM%3D19876/maximus.aspx?PN=CM8071505093011",
    "source": "https://seguimientogamer.com.ar/producto/maximus/19876/",
    "price": 328409,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-0",
    "store": "Compra Gamer",
    "model": "Mother ASUS PRIME A520M-K DDR4 AM4",
    "url": "https://compragamer.com/producto/Mother_ASUS_PRIME_A520M_K_DDR4_AM4_10578?cate=26",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/10578/",
    "price": 92750,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-0",
    "store": "Maximus",
    "model": "Motherboard Gigabyte A520M-K V2 AM4",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-Gigabyte-A520M-K-V2-AM4/ITEM%3D18222/maximus.aspx?PN=9MA52MK2-00-G11",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18222/",
    "price": 89736,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-1",
    "store": "Compra Gamer",
    "model": "Mother Asrock B450M-HDV 4.0 AM4 HDMI M.2",
    "url": "https://compragamer.com/producto/Mother_Asrock_B450M_HDV_4_0_AM4_HDMI_M_2_8273?cate=26",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/8273/",
    "price": 82877,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-2",
    "store": "Compra Gamer",
    "model": "Mother Asrock B550M-HDV DDR4 AM4",
    "url": "https://compragamer.com/producto/Mother_Asrock_B550M_HDV_DDR4_AM4_10535?cate=26",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/10535/",
    "price": 124600,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-2",
    "store": "Maximus",
    "model": "Motherboard MSI B550M A Pro AM4",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-MSI-B550M-A-Pro-AM4/ITEM%3D20048/maximus.aspx?PN=911-7C96-067",
    "source": "https://seguimientogamer.com.ar/producto/maximus/20048/",
    "price": 130178,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-3",
    "store": "Compra Gamer",
    "model": "Mother MSI PRO B650M-B AM5",
    "url": "https://compragamer.com/producto/Mother_MSI_PRO_B650M_B_AM5_18056?cate=26",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18056/",
    "price": 136179,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-3",
    "store": "Maximus",
    "model": "Motherboard MSI B650M-B PRO AM5",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-MSI-B650M-B-PRO-AM5/ITEM%3D20084/maximus.aspx?PN=911-7E28-020",
    "source": "https://seguimientogamer.com.ar/producto/maximus/20084/",
    "price": 162921,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-4",
    "store": "Compra Gamer",
    "model": "Mother Asrock B850M-X R2.0 AM5 DDR5",
    "url": "https://compragamer.com/producto/Mother_Asrock_B850M_X_R2_0_AM5_DDR5_18916?cate=26",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18916/",
    "price": 181552,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-4",
    "store": "Maximus",
    "model": "Motherboard MSI B850M-E Pro Evo AM5 DDR5",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-MSI-B850M-E-Pro-Evo-AM5-DDR5/ITEM%3D20961/maximus.aspx?PN=MSI-B850M-E-EVO",
    "source": "https://seguimientogamer.com.ar/producto/maximus/20961/",
    "price": 176970,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-5",
    "store": "Maximus",
    "model": "Motherboard Gigabyte H610M K Gen 5 DDR4 S1700",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-Gigabyte-H610M-K-Gen-5-DDR4-S1700/ITEM%3D14601/maximus.aspx?PN=H610M-K-GEN5-DDR4",
    "source": "https://seguimientogamer.com.ar/producto/maximus/14601/",
    "price": 128939,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-6",
    "store": "Maximus",
    "model": "Motherboard MSI B760M-E PRO DDR4 1700",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-MSI-B760M-E-PRO-DDR4-1700/ITEM%3D16658/maximus.aspx?PN=911-7D48-061",
    "source": "https://seguimientogamer.com.ar/producto/maximus/16658/",
    "price": 165576,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-7",
    "store": "Compra Gamer",
    "model": "Mother MSI PRO B760M-E S1700 DDR5",
    "url": "https://compragamer.com/producto/Mother_MSI_PRO_B760M_E_S1700_DDR5_15910?cate=49",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/15910/",
    "price": 145680,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "motherboard-7",
    "store": "Maximus",
    "model": "Motherboard Gigabyte B760M E DDR5 1700",
    "url": "https://www.maximus.com.ar/Producto/Motherboard-Gigabyte-B760M-E-DDR5-1700/ITEM%3D18335/maximus.aspx?PN=9MB76ME5-00-G10",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18335/",
    "price": 169383,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-0",
    "store": "Compra Gamer",
    "model": "Memoria Patriot Viper DDR4 8GB 3200MHz Steel CL16",
    "url": "https://compragamer.com/producto/Memoria_Patriot_Viper_DDR4_8GB_3200MHz_Steel_CL16_10166?cate=15",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/10166/",
    "price": 123500,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-0",
    "store": "Maximus",
    "model": "Memoria Ram Aimerican Telekinesis 8gb 3200 Mhz DDR4",
    "url": "https://www.maximus.com.ar/Producto/Memoria-Ram-Aimerican-Telekinesis-8gb-3200-Mhz-DDR4/ITEM%3D18898/maximus.aspx?PN=AIU8GD432",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18898/",
    "price": 114868,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-1",
    "store": "Compra Gamer",
    "model": "Memoria Team DDR4 16GB (2x8GB) 3200MHz Vulcan Z Grey CL16",
    "url": "https://compragamer.com/producto/Memoria_Team_DDR4_16GB_2x8GB_3200MHz_Vulcan_Z_Grey_CL16_19461?cate=15",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/19461/",
    "price": 265350,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-1",
    "store": "Maximus",
    "model": "Memoria Ram Hiksemi Armor 16GB (2x8gb) 3200Mhz DDR4",
    "url": "https://www.maximus.com.ar/Producto/Memoria-Ram-Hiksemi-Armor-16GB-2x8gb-3200Mhz-DDR4/ITEM%3D18113/maximus.aspx?PN=HSC416U32D3",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18113/",
    "price": 270709,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-2",
    "store": "Compra Gamer",
    "model": "Memoria Corsair DDR4 32GB (2x16GB) 3200MHz Vengeance C16",
    "url": "https://compragamer.com/producto/Memoria_Corsair_DDR4_32GB_2x16GB_3200MHz_Vengeance_C16_21412?cate=15",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/21412/",
    "price": 498287,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-3",
    "store": "Compra Gamer",
    "model": "Memoria KLEVV DDR5 16GB (2x8GB) 6000MHz FIT V CL30 Black",
    "url": "https://compragamer.com/producto/Memoria_KLEVV_DDR5_16GB_2x8GB_6000MHz_FIT_V_CL30_Black_21752?cate=15",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/21752/",
    "price": 566600,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-3",
    "store": "Maximus",
    "model": "Memoria Ram Patriot Viper Venom 16GB (2x8GB) 6000 Mhz CL36 DDR5",
    "url": "https://www.maximus.com.ar/Producto/Memoria-Ram-Patriot-Viper-Venom-16GB-2x8GB-6000-Mhz-CL36-DDR5/ITEM%3D21232/maximus.aspx?PN=PVV516G600C36K",
    "source": "https://seguimientogamer.com.ar/producto/maximus/21232/",
    "price": 619737,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-4",
    "store": "Compra Gamer",
    "model": "Memoria Patriot DDR5 32GB (2x16GB) 6400MHz Viper Venom CL32",
    "url": "https://compragamer.com/producto/Memoria_Patriot_DDR5_32GB_2x16GB_6400MHz_Viper_Venom_CL32_21283?cate=15",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/21283_v2/",
    "price": 1039990,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-4",
    "store": "Maximus",
    "model": "Memoria Ram Patriot Viper Elite 5 Ultra 32GB (2x16gb) 6400 Mhz DDR5 CL36",
    "url": "https://www.maximus.com.ar/Producto/Memoria-Ram-Patriot-Viper-Elite-5-Ultra-32GB-2x16gb-6400-Mhz-DDR5-CL36/ITEM%3D20859/maximus.aspx?PN=VEU532G6436K",
    "source": "https://seguimientogamer.com.ar/producto/maximus/20859_v2/",
    "price": 1319564,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "ram-5",
    "store": "Compra Gamer",
    "model": "Memoria Corsair DDR5 64GB (2x32GB) 6000MHz Vengeance Grey RGB CL40 AMD EXPO/Intel XMP 3.0",
    "url": "https://compragamer.com/producto/Memoria_Corsair_DDR5_64GB_2x32GB_6000MHz_Vengeance_Grey_RGB_CL40_AMD_EXPO_Intel_XMP_3_0_22314?cate=15",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/22314/",
    "price": 2200000,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-0",
    "store": "Compra Gamer",
    "model": "Disco Solido SSD Adata 480GB SU650 SATA 520MB/s*",
    "url": "https://compragamer.com/producto/Disco_Solido_SSD_Adata_480GB_SU650_SATA_520MB_s_12843?cate=81",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/12843/",
    "price": 125160,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-0",
    "store": "Maximus",
    "model": "Disco Solido SSD 480GB Oreton SATA III 2.5",
    "url": "https://www.maximus.com.ar/Producto/Disco-Solido-SSD-480GB-Oreton-SATA-III-25/ITEM%3D21293/maximus.aspx?PN=S500-480",
    "source": "https://seguimientogamer.com.ar/producto/maximus/21293/",
    "price": 125930,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-1",
    "store": "Maximus",
    "model": "Disco Solido SSD 1TB Kingston KC600 SATA III 2.5",
    "url": "https://www.maximus.com.ar/Producto/Disco-Solido-SSD-1TB-Kingston-KC600-SATA-III-25/ITEM%3D21256/maximus.aspx?PN=30-37694",
    "source": "https://seguimientogamer.com.ar/producto/maximus/21256/",
    "price": 584693,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-2",
    "store": "Maximus",
    "model": "Disco Solido SSD 500GB MSI Spatium M452 M.2 NVMe PCIe x4 4.0",
    "url": "https://www.maximus.com.ar/Producto/Disco-Solido-SSD-500GB-MSI-Spatium-M452-M2-NVMe-PCIe-x4-40/ITEM%3D21252/maximus.aspx?PN=SPATIUM-M452-NVMe-M.2",
    "source": "https://seguimientogamer.com.ar/producto/maximus/21252/",
    "price": 203895,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-3",
    "store": "Compra Gamer",
    "model": "Disco Solido SSD M.2 ADATA 1TB Legend 860 6000MB/s NVMe PCIe Gen4 x4",
    "url": "https://compragamer.com/producto/Disco_Solido_SSD_M_2_ADATA_1TB_Legend_860_6000MB_s_NVMe_PCIe_Gen4_x4_18143?cate=81",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18143/",
    "price": 340900,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-3",
    "store": "Maximus",
    "model": "Disco Solido SSD 1TB Patriot P410 M.2 NVMe PCIe X4 4.0",
    "url": "https://www.maximus.com.ar/Producto/Disco-Solido-SSD-1TB-Patriot-P410-M2-PCIe-X4-40/ITEM%3D19952/maximus.aspx?PN=P410P1TBM28H",
    "source": "https://seguimientogamer.com.ar/producto/maximus/19952/",
    "price": 322214,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-4",
    "store": "Compra Gamer",
    "model": "Disco Solido SSD M.2 ADATA 2TB Legend 900 PRO 7400MB/s NVMe PCIe Gen4 x4",
    "url": "https://compragamer.com/producto/Disco_Solido_SSD_M_2_ADATA_2TB_Legend_900_PRO_7400MB_s_NVMe_PCIe_Gen4_x4_18148?cate=81",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18148/",
    "price": 646250,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "storage-4",
    "store": "Maximus",
    "model": "Disco Solido SSD 2TB Western Digital SN3000 Green M.2 NVMe PCIe X4 4.0",
    "url": "https://www.maximus.com.ar/Producto/Disco-Solido-SSD-2TB-Western-Digital-SN3000-Green-M2-NVMe-PCIe-X4-40/ITEM%3D20776/maximus.aspx?PN=WDS200T4G0E",
    "source": "https://seguimientogamer.com.ar/producto/maximus/20776/",
    "price": 507259,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-2",
    "store": "Compra Gamer",
    "model": "Placa de Video Asrock Radeon RX 7600 8GB GDDR6 Challenger PRO OC",
    "url": "https://compragamer.com/producto/Placa_de_Video_Asrock_Radeon_RX_7600_8GB_GDDR6_Challenger_PRO_OC_20940?cate=62",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/20940/",
    "price": 635650,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-3",
    "store": "Compra Gamer",
    "model": "Placa de Video Asrock Radeon RX 9060 XT 16GB GDDR6 Challenger OC",
    "url": "https://compragamer.com/producto/Placa_de_Video_Asrock_Radeon_RX_9060_XT_16GB_GDDR6_Challenger_OC_17960?cate=62",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/17960/",
    "price": 1210950,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-3",
    "store": "Maximus",
    "model": "Placa de Video AMD Radeon Asus RX 9060 XT Dual 16GB GDDR6",
    "url": "https://www.maximus.com.ar/Producto/Placa-de-Video-AMD-Radeon-Asus-RX-9060-XT-Dual-16GB-GDDR6/ITEM%3D19627/maximus.aspx?PN=90YV0LG2-M0AA00",
    "source": "https://seguimientogamer.com.ar/producto/maximus/19627/",
    "price": 1518768,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-5",
    "store": "Maximus",
    "model": "Placa de Video Gigabyte Nvidia Geforce RTX 5060 Windforce Max 8GB OC GDDR7",
    "url": "https://www.maximus.com.ar/Producto/Placa-de-Video-Gigabyte-Nvidia-Geforce-RTX-5060-Windforce-Max-8GB-OC-GDDR7/ITEM%3D19698/maximus.aspx?PN=GV-N5060WF2MAX-OC-8GD",
    "source": "https://seguimientogamer.com.ar/producto/maximus/19698/",
    "price": 1049209,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-6",
    "store": "Compra Gamer",
    "model": "Placa de Video ASUS DUAL GeForce RTX 5070 12GB GDDR7 OC",
    "url": "https://compragamer.com/producto/Placa_de_Video_ASUS_DUAL_GeForce_RTX_5070_12GB_GDDR7_OC_19343?cate=6",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/19343/",
    "price": 1760500,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-6",
    "store": "Maximus",
    "model": "Placa de Video Gigabyte Nvidia Geforce RTX 5070 Eagle 12GB OC SFF GDDR7",
    "url": "https://www.maximus.com.ar/Producto/Placa-de-Video-Gigabyte-Nvidia-Geforce-RTX-5070-Eagle-12GB-OC-SFF-GDDR7/ITEM%3D18180/maximus.aspx?PN=9VN5070EO-00-G10",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18180/",
    "price": 1839035,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-0",
    "store": "Maximus",
    "model": "Fuente 550W MSI MAG A550BN 80 PLUS Bronze",
    "url": "https://www.maximus.com.ar/Producto/Fuente-550W-MSI-MAG-A550BN-80-PLUS-Bronze/ITEM%3D11519/maximus.aspx?PN=306-7ZP2A23-CE0",
    "source": "https://seguimientogamer.com.ar/producto/maximus/11519/",
    "price": 90708,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-1",
    "store": "Compra Gamer",
    "model": "Fuente XYZ 650W 80 Plus Bronze ARGB Phantom",
    "url": "https://compragamer.com/producto/Fuente_XYZ_650W_80_Plus_Bronze_ARGB_Phantom_18733?cate=34",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18733/",
    "price": 78350,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-1",
    "store": "Maximus",
    "model": "Fuente 650W 80 Plus Bronze Solarmax Black",
    "url": "https://www.maximus.com.ar/Producto/Fuente-650W-80-Plus-Bronze-Solarmax-Black/ITEM%3D15875/maximus.aspx?PN=22236K",
    "source": "https://seguimientogamer.com.ar/producto/maximus/15875/",
    "price": 68938,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-2",
    "store": "Compra Gamer",
    "model": "Fuente Cooler Master 750W 80 Plus Gold Full Modular MWE V3 ATX 3.1 PCIe 5.1",
    "url": "https://compragamer.com/producto/Fuente_Cooler_Master_750W_80_Plus_Gold_Full_Modular_MWE_V3_ATX_3_1_PCIe_5_1_17321?cate=34",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/17321/",
    "price": 138100,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-2",
    "store": "Maximus",
    "model": "Fuente 750W Arkham by XPG Coreshield 80 PLUS Gold - OEM",
    "url": "https://www.maximus.com.ar/Producto/Fuente-750W-Arkham-by-XPG-Coreshield-80-PLUS-Gold---OEM/ITEM%3D19608/maximus.aspx?PN=CORESHIELD750GD",
    "source": "https://seguimientogamer.com.ar/producto/maximus/19608/",
    "price": 107523,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-3",
    "store": "Compra Gamer",
    "model": "Fuente Asrock 850W 80 Plus Gold Steel Legend Full Modular ATX 3.1 PCIe 5.1 Cybenetics Platinum",
    "url": "https://compragamer.com/producto/Fuente_Asrock_850W_80_Plus_Gold_Steel_Legend_Full_Modular_ATX_3_1_PCIe_5_1_Cybenetics_Platinum_18172?cate=34",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18172/",
    "price": 160553,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-3",
    "store": "Maximus",
    "model": "Fuente 850W Cooler Master MWE 80 PLUS Gold",
    "url": "https://www.maximus.com.ar/Producto/Fuente-850W-Cooler-Master-MWE-80-PLUS-Gold/ITEM%3D18813/maximus.aspx?PN=MPE-8506-ACAG-BAR",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18813/",
    "price": 157434,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-4",
    "store": "Compra Gamer",
    "model": "Fuente Asrock 1000W 80 Plus Gold Steel Legend Full Modular ATX 3.1 PCIe 5.1 Cybenetics Platinum",
    "url": "https://compragamer.com/producto/Fuente_Asrock_1000W_80_Plus_Gold_Steel_Legend_Full_Modular_ATX_3_1_PCIe_5_1_Cybenetics_Platinum_18171?cate=34",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18171/",
    "price": 214399,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "psu-4",
    "store": "Maximus",
    "model": "Fuente 1000W Corsair RM1000e 80 PLUS Gold Full Modular PCIe 5.0",
    "url": "https://www.maximus.com.ar/Producto/Fuente-1000W-Corsair-RM1000e-80-PLUS-Gold-Full-Modular-PCIe-50/ITEM%3D16333/maximus.aspx?PN=CP-9020297-AR",
    "source": "https://seguimientogamer.com.ar/producto/maximus/16333/",
    "price": 308143,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "case-2",
    "store": "Compra Gamer",
    "model": "Gabinete Thermaltake View 170 Black 3x120mm ARGB Fans Vidrio Templado",
    "url": "https://compragamer.com/producto/Gabinete_Thermaltake_View_170_Black_3x120mm_ARGB_Fans_Vidrio_Templado_17282?cate=7",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/17282/",
    "price": 78260,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "case-2",
    "store": "Maximus",
    "model": "Gabinete LNZ M11 Fan x3 Fixed RGB Black",
    "url": "https://www.maximus.com.ar/Producto/Gabinete-LNZ-M11-Fan-x3-Fixed-RGB-Black/ITEM%3D21278/maximus.aspx?PN=M11-SF-FRGB",
    "source": "https://seguimientogamer.com.ar/producto/maximus/21278/",
    "price": 48761,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "case-3",
    "store": "Compra Gamer",
    "model": "Gabinete Corsair FRAME 4500X RS Glass 3x120mm ARGB Panoramic Curved Glass",
    "url": "https://compragamer.com/producto/Gabinete_Corsair_FRAME_4500X_RS_Glass_3x120mm_ARGB_Panoramic_Curved_Glass_20928?cate=7",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/20928/",
    "price": 232350,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "case-3",
    "store": "Maximus",
    "model": "Gabinete Gigabyte C201P Panoramic TG Fan x3 Argb - Black",
    "url": "https://www.maximus.com.ar/Producto/Gabinete-Gigabyte-C201P-Panoramic-TG-Fan-x3-Argb---Black/ITEM%3D18658/maximus.aspx?PN=GB-C201P",
    "source": "https://seguimientogamer.com.ar/producto/maximus/18658/",
    "price": 109559,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cooler-1",
    "store": "Compra Gamer",
    "model": "Cooler CPU DeepCool AG400 G2 ARGB 120mm",
    "url": "https://compragamer.com/producto/Cooler_CPU_DeepCool_AG400_G2_ARGB_120mm_20364?cate=36",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/20364_v2/",
    "price": 36210,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cooler-2",
    "store": "Compra Gamer",
    "model": "Cooler CPU Corsair NAUTILUS 240 RS LCD Water Cooler",
    "url": "https://compragamer.com/producto/Cooler_CPU_Corsair_NAUTILUS_240_RS_LCD_Water_Cooler_20987?cate=36",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/20987/",
    "price": 124808,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cooler-2",
    "store": "Maximus",
    "model": "CPU Water Cooler Raptor Aqua Core 240mm - Argb - Black",
    "url": "https://www.maximus.com.ar/Producto/CPU-Water-Cooler-Raptor-Aqua-Core-240mm---Argb---Black/ITEM%3D21313/maximus.aspx?PN=RAP-WC-240BL",
    "source": "https://seguimientogamer.com.ar/producto/maximus/21313/",
    "price": 77346,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cooler-3",
    "store": "Compra Gamer",
    "model": "Cooler CPU Antec Luna 360 ARGB Black Water Cooler",
    "url": "https://compragamer.com/producto/Cooler_CPU_Antec_Luna_360_ARGB_Black_Water_Cooler_21778?cate=36",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/21778/",
    "price": 96150,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cooler-3",
    "store": "Maximus",
    "model": "CPU Water Cooler Lovingcool 360mm Hk-W360-02 - Argb - White",
    "url": "https://www.maximus.com.ar/Producto/CPU-Water-Cooler-Lovingcool-360mm-Hk-W360-02---Argb---White/ITEM%3D19601/maximus.aspx?PN=Lovingcool-Hk-W360-02-White",
    "source": "https://seguimientogamer.com.ar/producto/maximus/19601/",
    "price": 95531,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "case-1",
    "store": "Compra Gamer",
    "model": "Gabinete ASUS PRIME AP303 Mesh 1x120mm Fan Black",
    "url": "https://compragamer.com/producto/Gabinete_ASUS_PRIME_AP303_Mesh_1x120mm_Fan_Black_22401?cate=7",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/22401/",
    "price": 135250,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-0",
    "store": "FullH4rd",
    "model": "Micro AMD Ryzen 5 4500 S/Video C/Cooler BOX AM4",
    "url": "https://fullh4rd.com.ar/prod/23359/micro-amd-ryzen-5-4500-s-video-c-cooler-box-am4",
    "source": "https://seguimientogamer.com.ar/producto/fullh4rd/23359/",
    "price": 185230,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-2",
    "store": "FullH4rd",
    "model": "Micro AMD Ryzen 5 5600GT C/Video C/Cooler BOX AM4 Simil 5600G",
    "url": "https://fullh4rd.com.ar/prod/27043/micro-amd-ryzen-5-5600gt-c-video-c-cooler-box-am4-simil-5600g",
    "source": "https://seguimientogamer.com.ar/producto/fullh4rd/27043/",
    "price": 383000,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-3",
    "store": "FullH4rd",
    "model": "Micro AMD Ryzen 7 5700G C/Video C/Cooler BOX AM4 Mejor Q 5600GT",
    "url": "https://fullh4rd.com.ar/prod/20304/micro-amd-ryzen-7-5700g-c-video-c-cooler-box-am4-mejor-q-5600gt",
    "source": "https://seguimientogamer.com.ar/producto/fullh4rd/20304/",
    "price": 399000,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "case-0",
    "store": "Compra Gamer",
    "model": "Gabinete Thermaltake View 170 Black 3x120mm ARGB Fans Vidrio Templado",
    "url": "https://compragamer.com/producto/Gabinete_Thermaltake_View_170_Black_3x120mm_ARGB_Fans_Vidrio_Templado_17282?cate=7",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/17282/",
    "price": 78260,
    "status": "published",
    "checked": "2026-12-17"
  },
  {
    "group": "gpu-1",
    "store": "Compra Gamer",
    "model": "Placa de Video Asrock Radeon RX 6600 8GB GDDR6 Challenger D (WhiteBox)",
    "url": "https://compragamer.com/producto/Placa_de_Video_Asrock_Radeon_RX_6600_8GB_GDDR6_Challenger_D_WhiteBox_18252?cate=62",
    "source": "https://seguimientogamer.com.ar/producto/compragamer/18252/",
    "price": null,
    "status": "unavailable",
    "checked": "2026-12-17"
  },
  {
    "group": "cpu-6",
    "store": "Hardcore Computación",
    "model": "Intel Core i3-12100F LGA1700",
    "url": "https://hardcorecomputacion.com.ar/producto/micro-intel-core-i3-12100f-lga1700/",
    "source": "https://seguimientogamer.com.ar/producto/hardcorecomputacion/45916/",
    "price": 148500,
    "status": "published",
    "checked": "2026-12-17"
  }
];
