ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([115.713863, -9.310729, 119.424263, -7.878968]);
var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1 = new ol.format.GeoJSON();
var features_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1 = format_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.readFeatures(json_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.addFeatures(features_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1);
var lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1, 
                style: style_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1,
                popuplayertitle: 'Ketentuan Khusus Kawasan Pertanian Pangan Berkelanjutan (KP2B)',
                interactive: true,
                title: '<img src="styles/legend/KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.png" /> Ketentuan Khusus Kawasan Pertanian Pangan Berkelanjutan (KP2B)'
            });
var format_KawasanPertahanandanKeamanan_2 = new ol.format.GeoJSON();
var features_KawasanPertahanandanKeamanan_2 = format_KawasanPertahanandanKeamanan_2.readFeatures(json_KawasanPertahanandanKeamanan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPertahanandanKeamanan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPertahanandanKeamanan_2.addFeatures(features_KawasanPertahanandanKeamanan_2);
var lyr_KawasanPertahanandanKeamanan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPertahanandanKeamanan_2, 
                style: style_KawasanPertahanandanKeamanan_2,
                popuplayertitle: 'Kawasan Pertahanan dan Keamanan',
                interactive: true,
                title: '<img src="styles/legend/KawasanPertahanandanKeamanan_2.png" /> Kawasan Pertahanan dan Keamanan'
            });
var format_KawasanTransportasi_3 = new ol.format.GeoJSON();
var features_KawasanTransportasi_3 = format_KawasanTransportasi_3.readFeatures(json_KawasanTransportasi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanTransportasi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanTransportasi_3.addFeatures(features_KawasanTransportasi_3);
var lyr_KawasanTransportasi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanTransportasi_3, 
                style: style_KawasanTransportasi_3,
                popuplayertitle: 'Kawasan Transportasi',
                interactive: true,
                title: '<img src="styles/legend/KawasanTransportasi_3.png" /> Kawasan Transportasi'
            });
var format_KawasanPermukiman_4 = new ol.format.GeoJSON();
var features_KawasanPermukiman_4 = format_KawasanPermukiman_4.readFeatures(json_KawasanPermukiman_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPermukiman_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPermukiman_4.addFeatures(features_KawasanPermukiman_4);
var lyr_KawasanPermukiman_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPermukiman_4, 
                style: style_KawasanPermukiman_4,
                popuplayertitle: 'Kawasan Permukiman',
                interactive: true,
                title: '<img src="styles/legend/KawasanPermukiman_4.png" /> Kawasan Permukiman'
            });
var format_KawasanPariwisata_5 = new ol.format.GeoJSON();
var features_KawasanPariwisata_5 = format_KawasanPariwisata_5.readFeatures(json_KawasanPariwisata_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPariwisata_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPariwisata_5.addFeatures(features_KawasanPariwisata_5);
var lyr_KawasanPariwisata_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPariwisata_5, 
                style: style_KawasanPariwisata_5,
                popuplayertitle: 'Kawasan Pariwisata',
                interactive: true,
                title: '<img src="styles/legend/KawasanPariwisata_5.png" /> Kawasan Pariwisata'
            });
var format_KawasanPeruntukanIndustri_6 = new ol.format.GeoJSON();
var features_KawasanPeruntukanIndustri_6 = format_KawasanPeruntukanIndustri_6.readFeatures(json_KawasanPeruntukanIndustri_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPeruntukanIndustri_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPeruntukanIndustri_6.addFeatures(features_KawasanPeruntukanIndustri_6);
var lyr_KawasanPeruntukanIndustri_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPeruntukanIndustri_6, 
                style: style_KawasanPeruntukanIndustri_6,
                popuplayertitle: 'Kawasan Peruntukan Industri',
                interactive: true,
                title: '<img src="styles/legend/KawasanPeruntukanIndustri_6.png" /> Kawasan Peruntukan Industri'
            });
var format_KawasanPembuanganHasilPengerukandiLaut_7 = new ol.format.GeoJSON();
var features_KawasanPembuanganHasilPengerukandiLaut_7 = format_KawasanPembuanganHasilPengerukandiLaut_7.readFeatures(json_KawasanPembuanganHasilPengerukandiLaut_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPembuanganHasilPengerukandiLaut_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPembuanganHasilPengerukandiLaut_7.addFeatures(features_KawasanPembuanganHasilPengerukandiLaut_7);
var lyr_KawasanPembuanganHasilPengerukandiLaut_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPembuanganHasilPengerukandiLaut_7, 
                style: style_KawasanPembuanganHasilPengerukandiLaut_7,
                popuplayertitle: 'Kawasan Pembuangan Hasil Pengerukan di Laut',
                interactive: true,
                title: '<img src="styles/legend/KawasanPembuanganHasilPengerukandiLaut_7.png" /> Kawasan Pembuangan Hasil Pengerukan di Laut'
            });
var format_KawasanPertambangandanEnergi_8 = new ol.format.GeoJSON();
var features_KawasanPertambangandanEnergi_8 = format_KawasanPertambangandanEnergi_8.readFeatures(json_KawasanPertambangandanEnergi_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPertambangandanEnergi_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPertambangandanEnergi_8.addFeatures(features_KawasanPertambangandanEnergi_8);
var lyr_KawasanPertambangandanEnergi_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPertambangandanEnergi_8, 
                style: style_KawasanPertambangandanEnergi_8,
                popuplayertitle: 'Kawasan Pertambangan dan Energi',
                interactive: true,
                title: '<img src="styles/legend/KawasanPertambangandanEnergi_8.png" /> Kawasan Pertambangan dan Energi'
            });
var format_KawasanPergaraman_9 = new ol.format.GeoJSON();
var features_KawasanPergaraman_9 = format_KawasanPergaraman_9.readFeatures(json_KawasanPergaraman_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPergaraman_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPergaraman_9.addFeatures(features_KawasanPergaraman_9);
var lyr_KawasanPergaraman_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPergaraman_9, 
                style: style_KawasanPergaraman_9,
                popuplayertitle: 'Kawasan Pergaraman',
                interactive: true,
                title: '<img src="styles/legend/KawasanPergaraman_9.png" /> Kawasan Pergaraman'
            });
var format_KawasanPerikanan_10 = new ol.format.GeoJSON();
var features_KawasanPerikanan_10 = format_KawasanPerikanan_10.readFeatures(json_KawasanPerikanan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPerikanan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPerikanan_10.addFeatures(features_KawasanPerikanan_10);
var lyr_KawasanPerikanan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPerikanan_10, 
                style: style_KawasanPerikanan_10,
                popuplayertitle: 'Kawasan Perikanan',
                interactive: true,
                title: '<img src="styles/legend/KawasanPerikanan_10.png" /> Kawasan Perikanan'
            });
var format_KawasanPertanian_11 = new ol.format.GeoJSON();
var features_KawasanPertanian_11 = format_KawasanPertanian_11.readFeatures(json_KawasanPertanian_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPertanian_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPertanian_11.addFeatures(features_KawasanPertanian_11);
var lyr_KawasanPertanian_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPertanian_11, 
                style: style_KawasanPertanian_11,
                popuplayertitle: 'Kawasan Pertanian',
                interactive: true,
                title: '<img src="styles/legend/KawasanPertanian_11.png" /> Kawasan Pertanian'
            });
var format_KawasanHutanProduksiKawasanPertahanandanKeamanan_12 = new ol.format.GeoJSON();
var features_KawasanHutanProduksiKawasanPertahanandanKeamanan_12 = format_KawasanHutanProduksiKawasanPertahanandanKeamanan_12.readFeatures(json_KawasanHutanProduksiKawasanPertahanandanKeamanan_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanHutanProduksiKawasanPertahanandanKeamanan_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanHutanProduksiKawasanPertahanandanKeamanan_12.addFeatures(features_KawasanHutanProduksiKawasanPertahanandanKeamanan_12);
var lyr_KawasanHutanProduksiKawasanPertahanandanKeamanan_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanHutanProduksiKawasanPertahanandanKeamanan_12, 
                style: style_KawasanHutanProduksiKawasanPertahanandanKeamanan_12,
                popuplayertitle: 'Kawasan Hutan Produksi/Kawasan Pertahanan dan Keamanan',
                interactive: true,
                title: '<img src="styles/legend/KawasanHutanProduksiKawasanPertahanandanKeamanan_12.png" /> Kawasan Hutan Produksi/Kawasan Pertahanan dan Keamanan'
            });
var format_KawasanHutanProduksiKawasanPermukiman_13 = new ol.format.GeoJSON();
var features_KawasanHutanProduksiKawasanPermukiman_13 = format_KawasanHutanProduksiKawasanPermukiman_13.readFeatures(json_KawasanHutanProduksiKawasanPermukiman_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanHutanProduksiKawasanPermukiman_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanHutanProduksiKawasanPermukiman_13.addFeatures(features_KawasanHutanProduksiKawasanPermukiman_13);
var lyr_KawasanHutanProduksiKawasanPermukiman_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanHutanProduksiKawasanPermukiman_13, 
                style: style_KawasanHutanProduksiKawasanPermukiman_13,
                popuplayertitle: 'Kawasan Hutan Produksi/Kawasan Permukiman',
                interactive: true,
                title: '<img src="styles/legend/KawasanHutanProduksiKawasanPermukiman_13.png" /> Kawasan Hutan Produksi/Kawasan Permukiman'
            });
var format_KawasanHutanProduksiKawasanPeruntukanIndustri_14 = new ol.format.GeoJSON();
var features_KawasanHutanProduksiKawasanPeruntukanIndustri_14 = format_KawasanHutanProduksiKawasanPeruntukanIndustri_14.readFeatures(json_KawasanHutanProduksiKawasanPeruntukanIndustri_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanHutanProduksiKawasanPeruntukanIndustri_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanHutanProduksiKawasanPeruntukanIndustri_14.addFeatures(features_KawasanHutanProduksiKawasanPeruntukanIndustri_14);
var lyr_KawasanHutanProduksiKawasanPeruntukanIndustri_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanHutanProduksiKawasanPeruntukanIndustri_14, 
                style: style_KawasanHutanProduksiKawasanPeruntukanIndustri_14,
                popuplayertitle: 'Kawasan Hutan Produksi/Kawasan Peruntukan Industri',
                interactive: true,
                title: '<img src="styles/legend/KawasanHutanProduksiKawasanPeruntukanIndustri_14.png" /> Kawasan Hutan Produksi/Kawasan Peruntukan Industri'
            });
var format_KawasanHutanProduksi_15 = new ol.format.GeoJSON();
var features_KawasanHutanProduksi_15 = format_KawasanHutanProduksi_15.readFeatures(json_KawasanHutanProduksi_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanHutanProduksi_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanHutanProduksi_15.addFeatures(features_KawasanHutanProduksi_15);
var lyr_KawasanHutanProduksi_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanHutanProduksi_15, 
                style: style_KawasanHutanProduksi_15,
                popuplayertitle: 'Kawasan Hutan Produksi',
                interactive: true,
                title: '<img src="styles/legend/KawasanHutanProduksi_15.png" /> Kawasan Hutan Produksi'
            });
var format_KawasanEkosistemMangrove_16 = new ol.format.GeoJSON();
var features_KawasanEkosistemMangrove_16 = format_KawasanEkosistemMangrove_16.readFeatures(json_KawasanEkosistemMangrove_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanEkosistemMangrove_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanEkosistemMangrove_16.addFeatures(features_KawasanEkosistemMangrove_16);
var lyr_KawasanEkosistemMangrove_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanEkosistemMangrove_16, 
                style: style_KawasanEkosistemMangrove_16,
                popuplayertitle: 'Kawasan Ekosistem Mangrove',
                interactive: true,
                title: '<img src="styles/legend/KawasanEkosistemMangrove_16.png" /> Kawasan Ekosistem Mangrove'
            });
var format_KawasanPencadanganKonservasidiLaut_17 = new ol.format.GeoJSON();
var features_KawasanPencadanganKonservasidiLaut_17 = format_KawasanPencadanganKonservasidiLaut_17.readFeatures(json_KawasanPencadanganKonservasidiLaut_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanPencadanganKonservasidiLaut_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPencadanganKonservasidiLaut_17.addFeatures(features_KawasanPencadanganKonservasidiLaut_17);
var lyr_KawasanPencadanganKonservasidiLaut_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPencadanganKonservasidiLaut_17, 
                style: style_KawasanPencadanganKonservasidiLaut_17,
                popuplayertitle: 'Kawasan Pencadangan Konservasi di Laut',
                interactive: true,
                title: '<img src="styles/legend/KawasanPencadanganKonservasidiLaut_17.png" /> Kawasan Pencadangan Konservasi di Laut'
            });
var format_KawasanKonservasiKawasanPermukiman_18 = new ol.format.GeoJSON();
var features_KawasanKonservasiKawasanPermukiman_18 = format_KawasanKonservasiKawasanPermukiman_18.readFeatures(json_KawasanKonservasiKawasanPermukiman_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanKonservasiKawasanPermukiman_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanKonservasiKawasanPermukiman_18.addFeatures(features_KawasanKonservasiKawasanPermukiman_18);
var lyr_KawasanKonservasiKawasanPermukiman_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanKonservasiKawasanPermukiman_18, 
                style: style_KawasanKonservasiKawasanPermukiman_18,
                popuplayertitle: 'Kawasan Konservasi/Kawasan Permukiman',
                interactive: true,
                title: '<img src="styles/legend/KawasanKonservasiKawasanPermukiman_18.png" /> Kawasan Konservasi/Kawasan Permukiman'
            });
var format_KawasanKonservasiKawasanPariwisata_19 = new ol.format.GeoJSON();
var features_KawasanKonservasiKawasanPariwisata_19 = format_KawasanKonservasiKawasanPariwisata_19.readFeatures(json_KawasanKonservasiKawasanPariwisata_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanKonservasiKawasanPariwisata_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanKonservasiKawasanPariwisata_19.addFeatures(features_KawasanKonservasiKawasanPariwisata_19);
var lyr_KawasanKonservasiKawasanPariwisata_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanKonservasiKawasanPariwisata_19, 
                style: style_KawasanKonservasiKawasanPariwisata_19,
                popuplayertitle: 'Kawasan Konservasi/Kawasan Pariwisata',
                interactive: true,
                title: '<img src="styles/legend/KawasanKonservasiKawasanPariwisata_19.png" /> Kawasan Konservasi/Kawasan Pariwisata'
            });
var format_KawasanKonservasiKawasanPertanian_20 = new ol.format.GeoJSON();
var features_KawasanKonservasiKawasanPertanian_20 = format_KawasanKonservasiKawasanPertanian_20.readFeatures(json_KawasanKonservasiKawasanPertanian_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanKonservasiKawasanPertanian_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanKonservasiKawasanPertanian_20.addFeatures(features_KawasanKonservasiKawasanPertanian_20);
var lyr_KawasanKonservasiKawasanPertanian_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanKonservasiKawasanPertanian_20, 
                style: style_KawasanKonservasiKawasanPertanian_20,
                popuplayertitle: 'Kawasan Konservasi/Kawasan Pertanian',
                interactive: true,
                title: '<img src="styles/legend/KawasanKonservasiKawasanPertanian_20.png" /> Kawasan Konservasi/Kawasan Pertanian'
            });
var format_KawasanKonservasi_21 = new ol.format.GeoJSON();
var features_KawasanKonservasi_21 = format_KawasanKonservasi_21.readFeatures(json_KawasanKonservasi_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanKonservasi_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanKonservasi_21.addFeatures(features_KawasanKonservasi_21);
var lyr_KawasanKonservasi_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanKonservasi_21, 
                style: style_KawasanKonservasi_21,
                popuplayertitle: 'Kawasan Konservasi',
                interactive: true,
                title: '<img src="styles/legend/KawasanKonservasi_21.png" /> Kawasan Konservasi'
            });
var format_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22 = new ol.format.GeoJSON();
var features_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22 = format_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.readFeatures(json_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.addFeatures(features_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22);
var lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22, 
                style: style_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22,
                popuplayertitle: 'Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Peruntukan Industri',
                interactive: true,
                title: '<img src="styles/legend/KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.png" /> Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Peruntukan Industri'
            });
var format_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23 = new ol.format.GeoJSON();
var features_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23 = format_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.readFeatures(json_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.addFeatures(features_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23);
var lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23, 
                style: style_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23,
                popuplayertitle: 'Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Pertanian',
                interactive: true,
                title: '<img src="styles/legend/KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.png" /> Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Pertanian'
            });
var format_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24 = new ol.format.GeoJSON();
var features_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24 = format_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.readFeatures(json_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.addFeatures(features_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24);
var lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24, 
                style: style_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24,
                popuplayertitle: 'Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya',
                interactive: true,
                title: '<img src="styles/legend/KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.png" /> Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya'
            });
var format_BadanAir_25 = new ol.format.GeoJSON();
var features_BadanAir_25 = format_BadanAir_25.readFeatures(json_BadanAir_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_BadanAir_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BadanAir_25.addFeatures(features_BadanAir_25);
var lyr_BadanAir_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BadanAir_25, 
                style: style_BadanAir_25,
                popuplayertitle: 'Badan Air',
                interactive: true,
                title: '<img src="styles/legend/BadanAir_25.png" /> Badan Air'
            });
var format_BatasAdministrasiWilayah_26 = new ol.format.GeoJSON();
var features_BatasAdministrasiWilayah_26 = format_BatasAdministrasiWilayah_26.readFeatures(json_BatasAdministrasiWilayah_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_BatasAdministrasiWilayah_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiWilayah_26.addFeatures(features_BatasAdministrasiWilayah_26);
var lyr_BatasAdministrasiWilayah_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiWilayah_26, 
                style: style_BatasAdministrasiWilayah_26,
                popuplayertitle: 'Batas Administrasi Wilayah',
                interactive: true,
    title: 'Batas Administrasi Wilayah<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_0.png" /> Kabupaten Bima<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_1.png" /> Kabupaten Dompu<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_2.png" /> Kabupaten Lombok Barat<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_3.png" /> Kabupaten Lombok Tengah<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_4.png" /> Kabupaten Lombok Timur<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_5.png" /> Kabupaten Lombok Utara<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_6.png" /> Kabupaten Sumbawa<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_7.png" /> Kabupaten Sumbawa Barat<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_8.png" /> Kota Bima<br />\
    <img src="styles/legend/BatasAdministrasiWilayah_26_9.png" /> Kota Mataram<br />' });
var group_PolaRuang = new ol.layer.Group({
                                layers: [lyr_KawasanPertahanandanKeamanan_2,lyr_KawasanTransportasi_3,lyr_KawasanPermukiman_4,lyr_KawasanPariwisata_5,lyr_KawasanPeruntukanIndustri_6,lyr_KawasanPembuanganHasilPengerukandiLaut_7,lyr_KawasanPertambangandanEnergi_8,lyr_KawasanPergaraman_9,lyr_KawasanPerikanan_10,lyr_KawasanPertanian_11,lyr_KawasanHutanProduksiKawasanPertahanandanKeamanan_12,lyr_KawasanHutanProduksiKawasanPermukiman_13,lyr_KawasanHutanProduksiKawasanPeruntukanIndustri_14,lyr_KawasanHutanProduksi_15,lyr_KawasanEkosistemMangrove_16,lyr_KawasanPencadanganKonservasidiLaut_17,lyr_KawasanKonservasiKawasanPermukiman_18,lyr_KawasanKonservasiKawasanPariwisata_19,lyr_KawasanKonservasiKawasanPertanian_20,lyr_KawasanKonservasi_21,lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22,lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23,lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24,lyr_BadanAir_25,],
                                fold: 'open',
                                title: 'Pola Ruang'});

lyr_GoogleSatelite_0.setVisible(true);lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.setVisible(true);lyr_KawasanPertahanandanKeamanan_2.setVisible(true);lyr_KawasanTransportasi_3.setVisible(true);lyr_KawasanPermukiman_4.setVisible(true);lyr_KawasanPariwisata_5.setVisible(true);lyr_KawasanPeruntukanIndustri_6.setVisible(true);lyr_KawasanPembuanganHasilPengerukandiLaut_7.setVisible(true);lyr_KawasanPertambangandanEnergi_8.setVisible(true);lyr_KawasanPergaraman_9.setVisible(true);lyr_KawasanPerikanan_10.setVisible(true);lyr_KawasanPertanian_11.setVisible(true);lyr_KawasanHutanProduksiKawasanPertahanandanKeamanan_12.setVisible(true);lyr_KawasanHutanProduksiKawasanPermukiman_13.setVisible(true);lyr_KawasanHutanProduksiKawasanPeruntukanIndustri_14.setVisible(true);lyr_KawasanHutanProduksi_15.setVisible(true);lyr_KawasanEkosistemMangrove_16.setVisible(true);lyr_KawasanPencadanganKonservasidiLaut_17.setVisible(true);lyr_KawasanKonservasiKawasanPermukiman_18.setVisible(true);lyr_KawasanKonservasiKawasanPariwisata_19.setVisible(true);lyr_KawasanKonservasiKawasanPertanian_20.setVisible(true);lyr_KawasanKonservasi_21.setVisible(true);lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.setVisible(true);lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.setVisible(true);lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.setVisible(true);lyr_BadanAir_25.setVisible(true);lyr_BatasAdministrasiWilayah_26.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1,group_PolaRuang,lyr_BatasAdministrasiWilayah_26];
lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanPertahanandanKeamanan_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Pertahanan dan Keamanan', });
lyr_KawasanTransportasi_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Transportasi', });
lyr_KawasanPermukiman_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanPariwisata_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanPeruntukanIndustri_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Peruntukan Industri', });
lyr_KawasanPembuanganHasilPengerukandiLaut_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Pembuangan Hasil Pengerukan di Laut', });
lyr_KawasanPertambangandanEnergi_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Pertambangan dan Energi', });
lyr_KawasanPergaraman_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Pergaraman', });
lyr_KawasanPerikanan_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanPertanian_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanHutanProduksiKawasanPertahanandanKeamanan_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Hutan Produksi/Kawasan Pertahanan dan Keamanan', });
lyr_KawasanHutanProduksiKawasanPermukiman_13.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Hutan Produksi/Kawasan Permukiman', });
lyr_KawasanHutanProduksiKawasanPeruntukanIndustri_14.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Hutan Produksi/Kawasan Peruntukan Industri', });
lyr_KawasanHutanProduksi_15.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanEkosistemMangrove_16.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanPencadanganKonservasidiLaut_17.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Pencadangan Konservasi di Laut', });
lyr_KawasanKonservasiKawasanPermukiman_18.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Konservasi/Kawasan Permukiman', });
lyr_KawasanKonservasiKawasanPariwisata_19.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Konservasi/Kawasan Pariwisata', });
lyr_KawasanKonservasiKawasanPertanian_20.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan Konservasi/Kawasan Pertanian', });
lyr_KawasanKonservasi_21.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Peruntukan Industri', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Pertanian', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_BadanAir_25.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', });
lyr_BatasAdministrasiWilayah_26.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KABUPATEN_': 'Batas Administrasi Wilayah', });
lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPertahanandanKeamanan_2.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanTransportasi_3.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPermukiman_4.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPariwisata_5.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPeruntukanIndustri_6.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPembuanganHasilPengerukandiLaut_7.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPertambangandanEnergi_8.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPergaraman_9.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPerikanan_10.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPertanian_11.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanHutanProduksiKawasanPertahanandanKeamanan_12.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanHutanProduksiKawasanPermukiman_13.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanHutanProduksiKawasanPeruntukanIndustri_14.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanHutanProduksi_15.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanEkosistemMangrove_16.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanPencadanganKonservasidiLaut_17.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanKonservasiKawasanPermukiman_18.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanKonservasiKawasanPariwisata_19.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanKonservasiKawasanPertanian_20.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanKonservasi_21.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_BadanAir_25.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', });
lyr_BatasAdministrasiWilayah_26.set('fieldImages', {'OBJECTID': 'Hidden', 'KABUPATEN_': 'TextEdit', });
lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_1.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPertahanandanKeamanan_2.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanTransportasi_3.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPermukiman_4.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPariwisata_5.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPeruntukanIndustri_6.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPembuanganHasilPengerukandiLaut_7.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPertambangandanEnergi_8.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPergaraman_9.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPerikanan_10.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPertanian_11.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanHutanProduksiKawasanPertahanandanKeamanan_12.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanHutanProduksiKawasanPermukiman_13.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanHutanProduksiKawasanPeruntukanIndustri_14.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanHutanProduksi_15.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanEkosistemMangrove_16.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanPencadanganKonservasidiLaut_17.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanKonservasiKawasanPermukiman_18.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanKonservasiKawasanPariwisata_19.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanKonservasiKawasanPertanian_20.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanKonservasi_21.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPeruntukanIndustri_22.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannyaKawasanPertanian_23.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KawasanyangMemberikanPerlindunganterhadapKawasanBawahannya_24.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_BadanAir_25.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_BatasAdministrasiWilayah_26.set('fieldLabels', {'KABUPATEN_': 'no label', });
lyr_BatasAdministrasiWilayah_26.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});