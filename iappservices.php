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
	global $server, $sql,$agencyid;
	$username	= $_GET['username'];
	$password	= $_GET['password'];
	$agencyid	= $_GET['agencyid'];
	$location	= $_GET['location'];
	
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
		ini_set('soap.wsdl_cache_enabled', '0');
		ini_set('soap.wsdl_cache_ttl', '0');
		try 
		{
			$wsdl="https://ldmax.loyalpuppy.com/ldwinservices.php?wsdl";
			//$client=new soapclient($wsdl); 

			/* $dataparam		= '<?xml version="1.0" encoding="UTF-8"?><downloadQueue><username>'.$username.'</username><password>'.$password.'</password><ownerid>'.$agencyid.'</ownerid></downloadQueue>';  
			$dataToken		= $dataparam;			
			$param=array('jxml'=>$dataToken);
			
			//Calling web service
			$resultenc		= $client->__call('downloadQueue', $param);			
			
			$ft=fopen("iapp.txt","a");
			fputs($ft,"Data: $resultenc");
			fclose($ft);
			
			
			
			$xml = simplexml_load_string($resultenc);
			
			//$xml = new SimpleXMLElement($resultenc);
			
			$ft=fopen("iapp1.txt","a");
			fputs($ft,"Data: $xml");
			fclose($ft);
			$json = json_encode($xml);
			$array = json_decode($json,TRUE);
			
			print_r($array); */
			echo "t";
			exit;
			// Content type
			//header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			//echo $_GET['callback'] . ' (' . $array . ');'; 
		}
		catch(SoapFault $fault)
		{
			/* printf("Message = %s\n",$e->__toString());
			$result	= $e->__toString(); */
			print_r($fault);
		}
	
		//$json = array($freqstat,$manner,$comments,$titles,$doption,$dtype,$job,$jobaddr,$pathgmap);
		//Encode the array to JSON
		//$json_data=json_encode($json); 

		

		
	}
}

?>