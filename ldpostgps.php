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


require_once("rg.php");
$docroot=getenv("DOCUMENT_ROOT");


$nn=date('Y-m-d h:i:s');



function build_data_files($boundary, $fields, $files){
    $data = '';
    $eol = "\r\n";

    $delimiter = '-------------' . $boundary;

    foreach ($fields as $name => $content) {
        $data .= "--" . $delimiter . $eol
            . 'Content-Disposition: form-data; name="' . $name . "\"".$eol.$eol
            . $content . $eol;
    }
$xname="userfile";

    foreach ($files as $name => $content) {
        $data .= "--" . $delimiter . $eol
            . 'Content-Disposition: form-data; name="' . $xname . '"; filename="' . $name . '"' . $eol
            //. 'Content-Type: image/png'.$eol
            . 'Content-Transfer-Encoding: binary'.$eol
            ;

        $data .= $eol;
        $data .= $content . $eol;
    }
    $data .= "--" . $delimiter . "--".$eol;


    return $data;
}

$username=$_POST["username"];
$password=$_POST["password"];
$dlocation=$_POST["dlocation"];
$usessl=$_POST["usessl"];
$agencyid=strtoupper($_POST["agencyid"]);
//right here we need to determine where we are posting this to.

//if ($_POST['usedloc']=="1") {
	//get location - for now i will hardcode it
	if($usessl=="1")
	{
		$protocol="https://";
	}
	else
	{
		$protocol="http://";
	}
	$location=$dlocation;
	//slam this post in, cledar the output buffer and capture the results and echo it back to the mobile app so it knows success or fail :)
	$url=$protocol.$location."/ldpostgps.php";

	$curl = curl_init();
	$url_data = http_build_query($_POST);
	$boundary = uniqid();
	$delimiter = '-------------' . $boundary;

	$post_data = build_data_files($boundary, $_POST, $files);


	curl_setopt_array($curl, array(
	  CURLOPT_URL => $url,
	  CURLOPT_RETURNTRANSFER => 1,
	  CURLOPT_MAXREDIRS => 10,
	  CURLOPT_TIMEOUT => 30,
	  //CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
	  CURLOPT_CUSTOMREQUEST => "POST",
	  CURLOPT_POST => 1,
	  CURLOPT_POSTFIELDS => $post_data,
	  CURLOPT_HTTPHEADER => array(
		//"Authorization: Bearer $TOKEN",
		"Content-Type: multipart/form-data; boundary=" . $delimiter,
		"Content-Length: " . strlen($post_data)

	  ),

	  
	));



	$response = curl_exec($curl);
	
	/* $fx=fopen("atestmsg1.txt","w");
	fputs($fx,$response);
	fclose($fx); */
	
	ob_clean();
	ob_start();
	die("$response");
	//$info = curl_getinfo($curl);
	//echo "code: ${info['http_code']}";

	//print_r($info['request_header']);

	//var_dump($response);
	$err = curl_error($curl);

	//echo "error";
	//var_dump($err);
	curl_close($curl);	
	//$pvars=var_dump_ret($_POST);
	//file_put_contents("vdr.txt",$pvars);
//}

?>

