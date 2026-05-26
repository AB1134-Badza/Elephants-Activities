var wms_layers = [];

// 1. BASELINE MAP LAYER
var lyr_GoogleSatellite_0 = new ol.layer.Tile({
    'title': 'Google Satellite',
    'opacity': 1.000000,
    source: new ol.source.XYZ({
        attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
        url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
    })
});

// 2. SENGWA-CHIRISA STUDY AREA BOUNDARY LAYER
var format_SengwaChirisa_1 = new ol.format.GeoJSON();
var features_SengwaChirisa_1 = format_SengwaChirisa_1.readFeatures(json_SengwaChirisa_1, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SengwaChirisa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SengwaChirisa_1.addFeatures(features_SengwaChirisa_1);
var lyr_SengwaChirisa_1 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_SengwaChirisa_1, 
    style: style_SengwaChirisa_1,
    popuplayertitle: 'Sengwa-Chirisa',
    interactive: false,
    title: '<img src="styles/legend/SengwaChirisa_1.png" /> Sengwa-Chirisa'
});

// Helper function to strip all attributes except the target 4 variables from features
function restrictFeaturesToFourAttributes(features) {
    var allowedAttributes = ['TagId', 'Timestamp', 'temperature', 'Behavior_State'];
    features.forEach(function(feature) {
        var properties = feature.getProperties();
        for (var key in properties) {
            if (allowedAttributes.indexOf(key) === -1 && key !== 'geometry') {
                feature.unset(key); // Completely deletes the attribute data from the feature object
            }
        }
    });
    return features;
}

// 3. ELEPHANT 4756 VECTOR LAYERS
// Foraging/Low Activity Layer
var format_4756ForagingLowActivity_2 = new ol.format.GeoJSON();
var features_4756ForagingLowActivity_2 = format_4756ForagingLowActivity_2.readFeatures(json_4756ForagingLowActivity_2, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
features_4756ForagingLowActivity_2 = restrictFeaturesToFourAttributes(features_4756ForagingLowActivity_2);
var jsonSource_4756ForagingLowActivity_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4756ForagingLowActivity_2.addFeatures(features_4756ForagingLowActivity_2);
var lyr_4756ForagingLowActivity_2 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_4756ForagingLowActivity_2, 
    style: style_4756ForagingLowActivity_2,
    popuplayertitle: '4756 Foraging/Low Activity',
    interactive: true,
    title: '<img src="styles/legend/4756ForagingLowActivity_2.png" /> 4756 Foraging/Low Activity'
});

// Resting/Static Layer
var format_4756RestingStatic_3 = new ol.format.GeoJSON();
var features_4756RestingStatic_3 = format_4756RestingStatic_3.readFeatures(json_4756RestingStatic_3, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
features_4756RestingStatic_3 = restrictFeaturesToFourAttributes(features_4756RestingStatic_3);
var jsonSource_4756RestingStatic_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4756RestingStatic_3.addFeatures(features_4756RestingStatic_3);
var lyr_4756RestingStatic_3 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_4756RestingStatic_3, 
    style: style_4756RestingStatic_3,
    popuplayertitle: '4756 Resting/Static',
    interactive: true,
    title: '<img src="styles/legend/4756RestingStatic_3.png" /> 4756 Resting/Static'
});

// Travelling/High Activity Layer
var format_4756TravellingHighActivity_4 = new ol.format.GeoJSON();
var features_4756TravellingHighActivity_4 = format_4756TravellingHighActivity_4.readFeatures(json_4756TravellingHighActivity_4, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
features_4756TravellingHighActivity_4 = restrictFeaturesToFourAttributes(features_4756TravellingHighActivity_4);
var jsonSource_4756TravellingHighActivity_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4756TravellingHighActivity_4.addFeatures(features_4756TravellingHighActivity_4);
var lyr_4756TravellingHighActivity_4 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_4756TravellingHighActivity_4, 
    style: style_4756TravellingHighActivity_4,
    popuplayertitle: '4756 Travelling/High Activity',
    interactive: true,
    title: '<img src="styles/legend/4756TravellingHighActivity_4.png" /> 4756 Travelling/High Activity'
});

// 4. ELEPHANT 4757 VECTOR LAYERS
// Foraging/Low Activity Layer
var format_4757ForagingLowActivity_5 = new ol.format.GeoJSON();
var features_4757ForagingLowActivity_5 = format_4757ForagingLowActivity_5.readFeatures(json_4757ForagingLowActivity_5, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
features_4757ForagingLowActivity_5 = restrictFeaturesToFourAttributes(features_4757ForagingLowActivity_5);
var jsonSource_4757ForagingLowActivity_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4757ForagingLowActivity_5.addFeatures(features_4757ForagingLowActivity_5);
var lyr_4757ForagingLowActivity_5 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_4757ForagingLowActivity_5, 
    style: style_4757ForagingLowActivity_5,
    popuplayertitle: '4757 Foraging/Low Activity',
    interactive: true,
    title: '<img src="styles/legend/4757ForagingLowActivity_5.png" /> 4757 Foraging/Low Activity'
});

// Resting/Static Layer
var format_4757RestingStatic_6 = new ol.format.GeoJSON();
var features_4757RestingStatic_6 = format_4757RestingStatic_6.readFeatures(json_4757RestingStatic_6, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
features_4757RestingStatic_6 = restrictFeaturesToFourAttributes(features_4757RestingStatic_6);
var jsonSource_4757RestingStatic_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4757RestingStatic_6.addFeatures(features_4757RestingStatic_6);
var lyr_4757RestingStatic_6 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_4757RestingStatic_6, 
    style: style_4757RestingStatic_6,
    popuplayertitle: '4757 Resting/Static',
    interactive: true,
    title: '<img src="styles/legend/4757RestingStatic_6.png" /> 4757 Resting/Static'
});

// Travelling/High Activity Layer
var format_4757TravellingHighActivity_7 = new ol.format.GeoJSON();
var features_4757TravellingHighActivity_7 = format_4757TravellingHighActivity_7.readFeatures(json_4757TravellingHighActivity_7, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
features_4757TravellingHighActivity_7 = restrictFeaturesToFourAttributes(features_4757TravellingHighActivity_7);
var jsonSource_4757TravellingHighActivity_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4757TravellingHighActivity_7.addFeatures(features_4757TravellingHighActivity_7);
var lyr_4757TravellingHighActivity_7 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_4757TravellingHighActivity_7, 
    style: style_4757TravellingHighActivity_7,
    popuplayertitle: '4757 Travelling/High Activity',
    interactive: true,
    title: '<img src="styles/legend/4757TravellingHighActivity_7.png" /> 4757 Travelling/High Activity'
});

// 5. MAP LAYERS VISIBILITY & INCLUSION ORDER
lyr_GoogleSatellite_0.setVisible(true);
lyr_SengwaChirisa_1.setVisible(true);
lyr_4756ForagingLowActivity_2.setVisible(true);
lyr_4756RestingStatic_3.setVisible(true);
lyr_4756TravellingHighActivity_4.setVisible(true);
lyr_4757ForagingLowActivity_5.setVisible(true);
lyr_4757RestingStatic_6.setVisible(true);
lyr_4757TravellingHighActivity_7.setVisible(true);

var layersList = [
    lyr_GoogleSatellite_0,
    lyr_SengwaChirisa_1,
    lyr_4756ForagingLowActivity_2,
    lyr_4756RestingStatic_3,
    lyr_4756TravellingHighActivity_4,
    lyr_4757ForagingLowActivity_5,
    lyr_4757RestingStatic_6,
    lyr_4757TravellingHighActivity_7
];

// 6. LAYOUT COLUMN ALIAS DEFINITIONS
var exclusiveFieldAliases = {
    'TagId': 'Tag ID', 
    'Timestamp': 'Timestamp', 
    'temperature': 'Temperature (°C)', 
    'Behavior_State': 'Behavior State'
};

lyr_SengwaChirisa_1.set('fieldAliases', {'id': 'id'});
lyr_4756ForagingLowActivity_2.set('fieldAliases', exclusiveFieldAliases);
lyr_4756RestingStatic_3.set('fieldAliases', exclusiveFieldAliases);
lyr_4756TravellingHighActivity_4.set('fieldAliases', exclusiveFieldAliases);
lyr_4757ForagingLowActivity_5.set('fieldAliases', exclusiveFieldAliases);
lyr_4757RestingStatic_6.set('fieldAliases', exclusiveFieldAliases);
lyr_4757TravellingHighActivity_7.set('fieldAliases', exclusiveFieldAliases);

// 7. INPUT COMPONENT IMAGE GRAPHICS SPECIFICATIONS
var exclusiveFieldImages = {
    'TagId': 'Range', 
    'Timestamp': 'TextEdit', 
    'temperature': 'Range', 
    'Behavior_State': 'TextEdit'
};

lyr_SengwaChirisa_1.set('fieldImages', {'id': 'TextEdit'});
lyr_4756ForagingLowActivity_2.set('fieldImages', exclusiveFieldImages);
lyr_4756RestingStatic_3.set('fieldImages', exclusiveFieldImages);
lyr_4756TravellingHighActivity_4.set('fieldImages', exclusiveFieldImages);
lyr_4757ForagingLowActivity_5.set('fieldImages', exclusiveFieldImages);
lyr_4757RestingStatic_6.set('fieldImages', exclusiveFieldImages);
lyr_4757TravellingHighActivity_7.set('fieldImages', exclusiveFieldImages);

// 8. POP-UP VISIBILITY FILTERS
var exclusivePopUpLabels = {
    'TagId': 'inline label - always visible', 
    'Timestamp': 'inline label - always visible', 
    'temperature': 'inline label - always visible', 
    'Behavior_State': 'inline label - always visible'
};

lyr_SengwaChirisa_1.set('fieldLabels', {'id': 'hidden attribute'});
lyr_4756ForagingLowActivity_2.set('fieldLabels', exclusivePopUpLabels);
lyr_4756RestingStatic_3.set('fieldLabels', exclusivePopUpLabels);
lyr_4756TravellingHighActivity_4.set('fieldLabels', exclusivePopUpLabels);
lyr_4757ForagingLowActivity_5.set('fieldLabels', exclusivePopUpLabels);
lyr_4757RestingStatic_6.set('fieldLabels', exclusivePopUpLabels);
lyr_4757TravellingHighActivity_7.set('fieldLabels', exclusivePopUpLabels);

// 9. LAYER GRAPHICS COMPOSITING OVERRIDES
lyr_4757TravellingHighActivity_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});