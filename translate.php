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
	$username	= $_GET['username'];
	$password	= $_GET['password'];
	$agencyid	= $_GET['agencyid'];
	$location	= $_GET['loc']; 
	$usessl		= $_GET['usessl']; 		
	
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
			
			/* $fx=fopen("iapp2.txt","w");
				fputs($fx,$result);
				fclose($fx); */
				
			//echo("XML is: $result\n\n");

			//lets translate it to JSON

			$xml = simplexml_load_string($result); 
			$json = json_encode($xml,JSON_FORCE_OBJECT); //not sure if you need force object or not?

			//echo("JSON is: $json\n\n");

			//load JSON into array (i dont think you will need to do this)

			$test=array();
			$xmarray=json_decode($json,true);

			//echo("Array: "); print_r($test); echo("\n\n");
			
			foreach($xmarray['S'] as $key=>$values) 
			{
				$freqstat[$key]	= $values;
			}
			
			foreach($xmarray['M'] as $keym=>$valuesm) 
			{
				$manner[$keym]	= $valuesm;
			}
			
			foreach($xmarray['SC'] as $keysc=>$valuessc) 
			{
				$comments[$keysc]	= $valuessc;
			}
			
			foreach($xmarray['ST'] as $keyst=>$valuesst) 
			{
				$titles[$keyst]	= $valuesst;
			}
			
			foreach($xmarray['Job'] as $keyj=>$valuesj) 
			{
				$job[$keyj]	= $valuesj;
			}
			
			foreach($xmarray['A'] as $keya=>$valuesa) 
			{
				$jobaddr[$keya]	= $valuesa;
			}
			
			foreach($xmarray['Sex'] as $keyse=>$valuesse) 
			{
				$sex[$keyse]	= $valuesse;
			}
			
			foreach($xmarray['Skin'] as $keysk=>$valuessk) 
			{
				$skin[$keysk]	= $valuessk;
			}
			
			foreach($xmarray['Hair'] as $keyh=>$valuesh) 
			{
				$hair[$keyh]	= $valuesh; 
			}
			
			foreach($xmarray['Ht'] as $keyht=>$valuesht) 
			{
				$height[$keyht]	= $valuesht;
			}
			
			foreach($xmarray['Wt'] as $keywt=>$valueswt) 
			{
				$weight[$keywt]	= $valueswt;
			}
			
			foreach($xmarray['Prop'] as $keyp=>$valuesp) 
			{
				$property[$keyp]	= $valuesp;
			}
			
			foreach($xmarray['ATM'] as $keya=>$valuesa) 
			{
				$atm[$keya]	= $valuesa;
			}
			
			if(is_array($job[0])) { $job1 = $job; } else { $job1[0] = $job;}
			if(is_array($jobaddr[0])) { $jobaddr1 = $jobaddr; } else { $jobaddr1[0] = $jobaddr;}
			if(is_array($freqstat[0])) { $freqstat1 = $freqstat; } else { $freqstat1[0] = $freqstat;}
			if(is_array($comments[0])) { $comments1 = $comments; } else { $comments1[0] = $comments;}
			if(is_array($titles[0])) { $titles1 = $titles; } else { $titles1[0] = $titles;}
			if(is_array($manner[0])) { $manner1 = $manner; } else { $manner1[0] = $manner;}
			if(is_array($atm[0])) { $atm1 = $atm; } else { $atm1[0] = $atm;}
			
			$json = array($freqstat1,$manner1,$comments1,$titles1,$job1,$jobaddr1,$sex,$skin,$hair,$height,$weight,$property,$atm);
			//Encode the array to JSON
			$json_data=json_encode($json); 
			
			/* $fx=fopen("iapp.txt","w");
			fputs($fx,"new here".$json_data);
			fclose($fx); */

			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');'; 
		}
		catch(SoapFault $fault)
		{
			/* printf("Message = %s\n",$e->__toString());
			$result	= $e->__toString(); */
			//print_r($fault);
			$failarr = array("FAIL");
			$json = array($failarr);
			$json_data=json_encode($json); 
			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  
		}
	}
}
if((isset($_GET['action'])) && ($_GET['action']=="downloadMsgs"))
{
	$username	= $_GET['username'];
	$password	= $_GET['password'];
	$agencyid	= $_GET['agencyid'];
	$location	= $_GET['loc']; 
	$usessl		= $_GET['usessl']; 	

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

			$result=$client->downloadMsgs($jxml);
			
			/* $fx=fopen("iapp2.txt","w");
			fputs($fx,json_encode($result));
			fclose($fx);  */
			
		
				
			//echo("XML is: $result\n\n");

			//lets translate it to JSON

			$xml = simplexml_load_string($result); 
			$json = json_encode($xml,JSON_FORCE_OBJECT); //not sure if you need force object or not?

			//echo("JSON is: $json\n\n");

			//load JSON into array (i dont think you will need to do this)

			$test=array();
			$xmarray=json_decode($json,true);

			//echo("Array: "); print_r($test); echo("\n\n");
			
			foreach($xmarray['Messages'] as $keyj=>$valuesj) 
			{
				$message[$keyj]	= $valuesj;
			}
			
			if(is_array($message[0])) { $message1 = $message; } else { $message1[0] = $message;}
			$json = array($message1);
			//Encode the array to JSON
			$json_data=json_encode($json); 
			


			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  
		}
		catch(SoapFault $fault)
		{
			/* printf("Message = %s\n",$e->__toString());
			$result	= $e->__toString(); */
			//print_r($fault);
			$failarr = array("FAIL");
			$json = array($failarr);
			$json_data=json_encode($json); 
			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  
		}
	}
}

if((isset($_GET['action'])) && ($_GET['action']=="dwnldcasejobs"))
{
	$username	= $_GET['username'];
	$password	= $_GET['password'];
	$agencyid	= $_GET['agencyid'];
	$location	= $_GET['loc']; 
	$usessl		= $_GET['usessl']; 
	$casenumber		= $_GET['casenumber'];	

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
			  <casenumber>".$casenumber."</casenumber>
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

			$result=$client->dwnldcasejbs($jxml);
			
			$fx=fopen("iapp2.txt","w");
			fputs($fx,json_encode($result));
			fclose($fx); 
			
		
				
			//echo("XML is: $result\n\n");

			//lets translate it to JSON

			$xml = simplexml_load_string($result); 
			$json = json_encode($xml,JSON_FORCE_OBJECT); //not sure if you need force object or not?

			//echo("JSON is: $json\n\n");

			//load JSON into array (i dont think you will need to do this)

			$test=array();
			$xmarray=json_decode($json,true);

			//echo("Array: "); print_r($test); echo("\n\n");
			
			foreach($xmarray['Jobs'] as $keyj=>$valuesj) 
			{
				$jobs[$keyj]	= $valuesj;
			}
			
			if(is_array($jobs[0])) { $jobs1 = $jobs; } else { $jobs1[0] = $jobs;}
			$json = array($jobs1);
			//Encode the array to JSON
			$json_data=json_encode($json); 
			


			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  
		}
		catch(SoapFault $fault)
		{
			/* printf("Message = %s\n",$e->__toString());
			$result	= $e->__toString(); */
			//print_r($fault);
			$failarr = array("FAIL");
			$json = array($failarr);
			$json_data=json_encode($json); 
			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  
		}
	}
}

//echo "test";
?>