<? 
//ini_set("display_errors","On");
//error_reporting(2047);
ob_start();

/*
$fp=fopen("/localssd/fullpost.log","a");
$msg="POST:\n".var_dump_ret($_POST)."\n\n";
fputs($fp,$msg);
fclose($fp);
*/

function var_dump_ret($mixed = null) {
  ob_start();
  var_dump($mixed);
  $content = ob_get_contents();
  ob_end_clean();
  return $content;
}

/*
$fp=fopen("test1.txt","w");
$msg="POST:\n".var_dump_ret($_POST)."\n\n";
fputs($fp,$msg);
fclose($fp); 
 

$fp=fopen("test2.txt","w");
fputs($fp,$_POST['currentToken']);
fclose($fp);  */

/* $fp=fopen("test3.txt","w");
fputs($fp,$_POST['auth']);
fclose($fp);  */

//$action = $_GET['subscription'];

//$url = $_POST['endpoint'];

//$url = "https://fcm.googleapis.com/fcm/send";

//$deviceid = str_replace("https://fcm.googleapis.com/fcm/send/","",$_POST['endpoint']);

//$url = "https://fcm.googleapis.com/fcm/send/".$_POST['currentToken'];


//new

	$username	= $_POST['username'];
	$password	= $_POST['password'];
	$agencyid	= $_POST['agencyid'];
	$location	= $_POST['loc']; 
	$usessl		= $_POST['usessl'];  
	
	/* $username	= $_GET['username'];
	$password	= $_GET['password'];
	$agencyid	= $_GET['agencyid'];
	$location	= $_GET['loc']; 
	$usessl		= $_GET['usessl']; */
	
	
	/* $username	= "testps";
	$password	= "testps";
	$agencyid	= "LDMAX";
	$location	= "ldmax.loyalpuppy.com"; 
	$usessl		= 1; */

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
			
			$msgnotif = rtrim($msgnotif,", ");
			if(is_array($message[0])) { $message1 = $message; } else { $message1[0] = $message;}
			/* $json = array($message1);
			//Encode the array to JSON
			$json_data=json_encode($json); 
			


			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  */ 
		}
		catch(SoapFault $fault)
		{
			$failarr = array("FAIL");
			$json = array($failarr);
			$json_data=json_encode($json); 
			// Content type
			header("Content-type: application/json"); 

			//JSONP - Make it as JSONP object
			echo $_GET['callback'] . ' (' . $json_data . ');';  
		}
	}

// end new

/* $msgnotif = "";
for($i=0;$i<count($message1);$i++)
{
	//$msgnotif = $msgnotif."Case: ".$message1[$i]['casenumber'].", ";
	$msgsubstr[$i] = substr($message1[$i]['msg'],20);
	$msgnotifarr = [
		'title' => "For Casenumber: ".$message1[$i]['casenumber'], 
		'body' => $msgsubstr[$i], 
	  ]
}

$postArray = [
		'to' => $deviceid,
		'notification' => $msgnotifarr,
	];  */
	
$msgcount = count($message1);

$msgtitle = $msgcount." New Messages Received";

if($msgcount>0)
{
	for($i=0;$i<count($message1);$i++)
	{
		$msgtitlea = "Messages For ".$agencyid." Casenumber ".$message1[$i]['casenumber'];	
		$msgsubstra = substr($message1[$i]['msg'],20);
		//$msgbodya = $msgsubstra; 
		
		$msgbodya = $message1[$i]['msg'];
		$ms = $agencyid."_".$i;

		$url = "https://fcm.googleapis.com/fcm/send";

		$deviceid = $_POST['currentToken'];
		
		/* $postArray = [
			'message' => [
				'to' => $deviceid,
				'notification' => [
					'title' => $msgtitlea, 
					'body' => $msgbodya,
					'requireInteraction' => true, 
				],
				'data' => [
					'msgid' => $message1[$i]['msgid'], 
					'casenumber' => $message1[$i]['casenumber'],
					'jobnumber' => $message1[$i]['jobnumber'],
					'agencyid' => $agencyid,
					'ms' => $ms, 
				],
				'webpush' => [
					'headers': [
						'Urgency': 'high'
					],
				],
			  
			]
		];   */
		
		/* $postArray = [
			'to' => $deviceid,
			'notification' => [
			'title' => $msgtitlea, 
			'body' => $msgbodya,
			'requireInteraction' => true, 
		  ],
		  'data' => [
			'msgid' => $message1[$i]['msgid'], 
			'casenumber' => $message1[$i]['casenumber'],
			'jobnumber' => $message1[$i]['jobnumber'],
			'agencyid' => $agencyid,
			'ms' => $ms,
		  ],
		];    */
		
		$postArray = [
			'to' => $deviceid,
			'notification' => [
			'title' => $msgtitlea, 
			'body' => $msgbodya,
			'requireInteraction' => true, 
			"click_action" => "https://rocket.loyalpuppy.com/msgreply.html",
		  ],
		  'data' => [
			'msgid' => $message1[$i]['msgid'], 
			'casenumber' => $message1[$i]['casenumber'],
			'jobnumber' => $message1[$i]['jobnumber'],
			'agencyid' => $agencyid,
			'ms' => $ms,
		  ],
		  'webpush' => [
				'fcm_options' => [
					'link' => 'https://rocket.loyalpuppy.com/msgreply.html'
				],
			],
		];   
		
		
		
		/* $postArray = [
			'to' => $deviceid,
		  'data' => [
			'msgid' => $message1[$i]['msgid'], 
			'casenumber' => $message1[$i]['casenumber'],
			'jobnumber' => $message1[$i]['jobnumber'],
			'agencyid' => $agencyid,
			'ms' => $ms,
			'requireInteraction' => true,
			'notification' => [
			'title' => $msgtitlea, 
			'body' => $msgbodya,
			'requireInteraction' => true, 
		  ], 
		  ]
		];  */



		//$url = "https://fcm.googleapis.com/v1/projects/dcaapp/messages:send";

		$payloadJSON = json_encode($postArray);

		$ch = curl_init();

		curl_setopt($ch, CURLOPT_URL,$url);
		curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
		curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
		curl_setopt($ch, CURLOPT_HEADER, 1);
		//curl_setopt($ch, CURLOPT_HTTPHEADER, array("Content-Type: application/json"));
		//curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: Bearer 123456","apns-topic: $apns_topic"]);
		//curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: Bearer BCMnAGf6R8ftgTkKWqVBQctAf26an6EArhPzAriV2WQVC46Of40y9n-KqgaqpHbWuEAtP7CCM4I8vN8qP4xzrWc"]);

		curl_setopt($ch, CURLOPT_HTTPHEADER, array("Content-Type: application/json", "Authorization: key=AAAA10N3Qjg:APA91bG7360XiURyvTmWP9Y49mkWL5F41eiYWkoVSiIhL14qWCHlZxa_rs3CMldgOz-agmW7R4bW4_nKnVrdKDqtyJ0hCwso_c75N2S5Qnk2eL96eeId2_PjW17tWGYJNQeWgYZXpPa_"));
		curl_setopt($ch, CURLOPT_POSTFIELDS, $payloadJSON);

		
		$curl_scraped_page = curl_exec($ch);
		
		/* $fx=fopen("atestu1.txt","w");
		fputs($fx,json_encode($curl_scraped_page));
		fclose($fx); */

		echo json_encode($curl_scraped_page);
		
	}
}

?>