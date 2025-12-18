var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_POI_1 = new ol.format.GeoJSON();
var features_POI_1 = format_POI_1.readFeatures(json_POI_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POI_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POI_1.addFeatures(features_POI_1);
var lyr_POI_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POI_1, 
                style: style_POI_1,
                popuplayertitle: 'POI',
                interactive: true,
                title: '<img src="styles/legend/POI_1.png" /> POI'
            });
var format_Faskes_2 = new ol.format.GeoJSON();
var features_Faskes_2 = format_Faskes_2.readFeatures(json_Faskes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Faskes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Faskes_2.addFeatures(features_Faskes_2);
var lyr_Faskes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Faskes_2, 
                style: style_Faskes_2,
                popuplayertitle: 'Faskes',
                interactive: true,
                title: '<img src="styles/legend/Faskes_2.png" /> Faskes'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_POI_1.setVisible(true);lyr_Faskes_2.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_POI_1,lyr_Faskes_2];
lyr_POI_1.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'name': 'name', });
lyr_Faskes_2.set('fieldAliases', {'objectid_1': 'objectid_1', 'objectid': 'objectid', 'puskes_cod': 'puskes_cod', 'cat_id': 'cat_id', 'cat_name': 'cat_name', 'long': 'long', 'lat': 'lat', 'rw': 'rw', 'rt': 'rt', 'jenis_posy': 'jenis_posy', 'kecamatan': 'kecamatan', 'kelurahan': 'kelurahan', 'status': 'status', 'last_edi_1': 'last_edi_1', 'telp': 'telp', 'jplyrs': 'jplyrs', 'kelas': 'kelas', 'jprs': 'jprs', 'bpjs': 'bpjs', 'email': 'email', 'kategori': 'kategori', 'nama': 'nama', 'address': 'address', 'x': 'x', 'y': 'y', 'Field': 'Field', });
lyr_POI_1.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'name': 'TextEdit', });
lyr_Faskes_2.set('fieldImages', {'objectid_1': '', 'objectid': '', 'puskes_cod': '', 'cat_id': '', 'cat_name': '', 'long': '', 'lat': '', 'rw': '', 'rt': '', 'jenis_posy': '', 'kecamatan': '', 'kelurahan': '', 'status': '', 'last_edi_1': '', 'telp': '', 'jplyrs': '', 'kelas': '', 'jprs': '', 'bpjs': '', 'email': '', 'kategori': '', 'nama': '', 'address': '', 'x': '', 'y': '', 'Field': '', });
lyr_POI_1.set('fieldLabels', {'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - visible with data', 'building': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr_Faskes_2.set('fieldLabels', {'objectid_1': 'no label', 'objectid': 'no label', 'puskes_cod': 'no label', 'cat_id': 'no label', 'cat_name': 'no label', 'long': 'no label', 'lat': 'no label', 'rw': 'no label', 'rt': 'no label', 'jenis_posy': 'no label', 'kecamatan': 'no label', 'kelurahan': 'no label', 'status': 'no label', 'last_edi_1': 'no label', 'telp': 'no label', 'jplyrs': 'no label', 'kelas': 'no label', 'jprs': 'no label', 'bpjs': 'no label', 'email': 'no label', 'kategori': 'no label', 'nama': 'no label', 'address': 'no label', 'x': 'no label', 'y': 'no label', 'Field': 'no label', });
lyr_Faskes_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});