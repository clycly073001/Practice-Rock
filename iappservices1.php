<?php
ob_start();
$today=date("Y-m-d");
$now=date("H:i");

require_once("rg.php");

//require("utilnewapp.php"); 
//require("cronutil.php3");

$docroot=$_SERVER["DOCUMENT_ROOT"];
if((isset($_GET['action'])) && ($_GET['action']=="downloadQueue"))
{
	//global $server, $sql,$agencyid;
	/* $username	= $_GET['username'];
	$password	= $_GET['password'];
	$agencyid	= $_GET['agencyid'];
	$location	= $_GET['location']; 
	$usessl="1";*/
	$username="TP";
	$password="7012";
	$location="redknuckles.it";
	$agencyid="AZTAG";
	$usessl="1";

	
	// New
	$freqstat	= array();
	$manner		= array();
	$job		= array();
	$comments	= array();
	$titles		= array();
	$jobaddr	= array();
	$doption	= array();
	$dtype		= array();
	$pathgmap	= array();
	// End New 
	
	if(($username=="") || ($password=="") || ($agencyid==""))
	{
		$json = "Authentication Failure";
		//Encode the array to JSON
		$json_data=json_encode($json); 

		// Content type
		header("Content-type: application/json"); 

		//JSONP - Make it as JSONP object
		echo $_GET['callback'] . ' (' . $json_data . ');'; 
	}
	else
	{
		try 
		{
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
		}
		catch(SoapFault $fault)
		{
			/* printf("Message = %s\n",$e->__toString());
			$result	= $e->__toString(); */
			print_r($fault);
		}
	}
}
//echo "test";
?>