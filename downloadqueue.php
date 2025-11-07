<?php 
$username="TP";
$password="7012";
$location="redknuckles.it";
$agencyid="AZTAG";
$usessl="1";

/*
$username="TP";
$password="7012";
$location="50.17.251.123"; //this is the old independent server lol
$agencyid="LDMAX";
$usessl="0";
*/

/*
$username="TP";
$password="7012";
$location="ldmax.loyalpuppy.com";
$agencyid="LDMAX";
$usessl="1";
*/

//see, we have no control over these other servers but with our own WSDL we dont care.

// we ABSOLUTELY need to use our own local WSDL file. this is because some servers use nusoap which doesn't make a proper one.

$wsdlpath="ldwinservices.wsdl";

$protocol="http://";
if ($usessl=="1") {
  $protocol="https://";
}

$location=$protocol.$location;

$jxml="<?xml version=\"1.0\" ?>
<auth>
  <username>".$username."</username>
  <password>".$password."</password>
  <ownerid>".$agencyid."</ownerid>
</auth>";

if ($usessl=="1") {
$options = array(
    'cache_wsdl' => 0,
    'uri'=>"urn:ld",
    'compression'=> SOAP_COMPRESSION_ACCEPT | SOAP_COMPRESSION_GZIP | SOAP_COMPRESSION_DEFLATE,
    'trace' => 1,
    'stream_context' => stream_context_create(array(
          'ssl' => array(
               'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
          )
    )));
}
else {
  $options=array('location'=>$location."/ldwinservices.php",
'cache_wsdl' => 0,
    'uri'=>"urn:ld",
    'compression'=> SOAP_COMPRESSION_ACCEPT | SOAP_COMPRESSION_GZIP | SOAP_COMPRESSION_DEFLATE,
    'trace' => 1);
}


libxml_disable_entity_loader(false);
$client = new SoapClient($wsdlpath,$options);
$client->__setLocation($location."/ldwinservices.php");


$result=$client->downloadQueue($jxml);

echo("XML is: $result\n\n");

//lets translate it to JSON

$xml = simplexml_load_string($result); 
$json = json_encode($xml,JSON_FORCE_OBJECT); //not sure if you need force object or not?

echo("JSON is: $json\n\n");

//load JSON into array (i dont think you will need to do this)

$test=array();
$test=json_decode($json,true);

echo("Array: "); print_r($test); echo("\n\n");

