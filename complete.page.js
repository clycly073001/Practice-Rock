/* Database Allocation */
alasql("CREATE LOCALSTORAGE DATABASE IF NOT EXISTS dcaiph2_db");
alasql("ATTACH LOCALSTORAGE DATABASE dcaiph2_db");
alasql("USE dcaiph2_db");


var res = alasql("SELECT count(*) as cnt FROM login");
//console.log(res);
//console.log(res[0]['cnt']);
if (res[0]['cnt'] < 1) {
	window.location = "login.html";
}

var online;
if (navigator.onLine) {
	online = "yes";
}
else {
	online = "no";
}

var dt = new Date();
var time = dt.getHours().toString().padStart(2, "0") + ":" + dt.getMinutes().toString().padStart(2, "0");
$("#timetxt").val(time);

var currentTime = new Date();

var month = currentTime.getMonth() + 1;
var day = currentTime.getDate();
var year = currentTime.getFullYear();

var date1 = month + "/" + day + "/" + year;
$("#datetxt").val(date1);

/* var y = document.getElementById("menuul");
y.style.display = "none"; */

/* $(".mcontainer").click(function()
{
	x = this;
	x.classList.toggle("change");
	//$(".menucl").show();

	if (y.style.display == "none") {
		y.style.display = "block";
	} else {
		y.style.display = "none";
	 }
});
 */
var parmres = alasql("select * from paramsiph where paramid=1");

$(document).ready(function () {
	console.log(parmres)
	var adrid = parmres[0]['adrid'];
	var seladdress = alasql("select * from addressn where adrid="+adrid);
	var seladdrs = "<b>Selected Address: </b>"+seladdress[0]['addr']+",<br/> "+seladdress[0]['addr1']+",<br/> "+seladdress[0]['city']+" "+seladdress[0]['state']+" "+seladdress[0]['zip'];
	$("#seladdr").html(seladdrs);
	
	var mannerres = alasql("select * from manners where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#how').empty();	
	$('#how-menu').empty();	
	var p = 0;
	if (mannerres.length > 0) {
		var hoption = '<option value="">Select How</option>';	
		var option = '';
		for (var i = 0; i < mannerres.length; i++) {
			hoption += '<option value="' + mannerres[i]['mannerid'] + "~" + mannerres[i]['manner'] + '">' + mannerres[i]['manner'] + '</option>';
			if(i==0)
			{
				var clli = "ui-first-child";
			}
			else
			{
				var clli = "";
			}
			p = i + 1;
			option +='<li data-option-index="'+p+'" data-icon="false" class="'+clli+'" role="option" aria-selected="false"><a href="#" tabindex="-1" class="ui-btn" id="' + mannerres[i]['mannerid'] + "~" + mannerres[i]['manner'] + '">' + mannerres[i]['manner'] + '</a></li>';
		}
		$('#how').append(hoption);
		$('#how-menu').append(option);
	} 
	
	
	
	var titleres = alasql("select * from title where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#title').empty();
	$('#title-menu').empty();
	var t = 0;
	if (titleres.length > 0) {
		var toption = '';
		var tsoption = '<option value="">Select Title</option>';
		for (var i = 0; i < titleres.length; i++) {
			tsoption += '<option value="' + titleres[i]['stitle'] + '">' + titleres[i]['stitle'] + '</option>';
			t = i + 1;
			toption +='<li data-option-index="'+t+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn manid" id="' + titleres[i]['stitle'] + '">' + titleres[i]['stitle'] + '</a></li>';
		}
		$('#title').append(tsoption);
		$('#title-menu').append(toption);
	}

	var commentres = alasql("select * from scomments where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#addlcomments1').empty();
	$('#addlcomments1-menu').empty();
	var c = 0;
	console.log(commentres);
	if (commentres.length > 0) {
		var cloption = '';
		var coption = '<option value="">Select Comment</option>';
		for (var i = 0; i < commentres.length; i++) {
			coption += '<option value="' + commentres[i]['sdisplay'] + '">' + commentres[i]['sdisplay'] + '</option>';
			c = i + 1;
			cloption +='<li data-option-index="'+c+'" data-icon="false" class="" role="option" aria-selected="false" data-id="adlcom" data-opvalue="' + commentres[i]['comment'] + '"><a href="javascript:void(0);" tabindex="-1" class="ui-btn manid" id="' + commentres[i]['sdisplay'] + '">' + commentres[i]['sdisplay'] + '</a></li>';
		}
		$('#addlcomments1').append(coption);
		$('#addlcomments1-menu').append(cloption);
	}

	var sexres = alasql("select * from sex where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#sex').empty();
	var sx = 0;
	if (sexres.length > 0) {
		var sxloption = '';
		var sxoption = '<option value="">Select Sex</option>';
		for (var i = 0; i < sexres.length; i++) {
			sxoption += '<option value="' + sexres[i]['sexvalue'] + '">' + sexres[i]['sexvalue'] + '</option>';
			sx = i + 1;
			sxloption +='<li data-option-index="'+sx+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn manid" id="' + sexres[i]['sexvalue'] + '">' + sexres[i]['sexvalue'] + '</a></li>';
		}
		$('#sex').append(sxoption);
		$('#sex-menu').append(sxloption);
	}

	var skinres = alasql("select * from skin where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#skin').empty();
	$('#skin-menu').empty();
	var sk = 0;
	if (skinres.length > 0) {
		var skloption = '';
		var skoption = '<option value="">Select Skin</option>';
		for (var i = 0; i < skinres.length; i++) {
			skoption += '<option value="' + skinres[i]['skinvalue'] + '">' + skinres[i]['skinvalue'] + '</option>';
			sk = i + 1;
			skloption +='<li data-option-index="'+sk+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn manid" id="' + skinres[i]['skinvalue'] + '">' + skinres[i]['skinvalue'] + '</a></li>';
		}
		$('#skin').append(skoption);
		$('#skin-menu').append(skloption);
	}

	var hairres = alasql("select * from hair where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#hair').empty();
	$('#hair-menu').empty();
	var hr = 0;
	if (hairres.length > 0) {
		var hrloption = '';
		var hroption = '<option value="">Select Hair</option>';
		for (var i = 0; i < hairres.length; i++) {
			hroption += '<option value="' + hairres[i]['hvalue'] + '">' + hairres[i]['hvalue'] + '</option>';
			hr = i + 1;
			hrloption +='<li data-option-index="'+hr+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn " id="' + hairres[i]['hvalue'] + '">' + hairres[i]['hvalue'] + '</a></li>';
		}
		$('#hair').append(hroption);
		$('#hair-menu').append(hrloption);
	}

	var htres = alasql("select * from height where agencyid='" + parmres[0]['agencyid'] + "'");
	console.log(htres);
	$('#height').empty();
	$('#height-menu').empty();
	var ht = 0;
	
	if (htres.length > 0) {
	   htres = htres.filter(item => item.htvalue.trim() !== ''); 
	    htres.sort(function(a, b) {
	        const toInches = (str) => {
	            let match = str.htvalue.match(/(\d+)ft(?: (\d+)in)?/);
	            if (!match) {
	                if (str.htvalue === 'Less than 4ft') return 0;
	                if (str.htvalue === 'Seated') return 1e6;
	                if (str.htvalue === 'Unknown') return 1e7;
	                return 1e5;
	            }
	            let feet = parseInt(match[1]);
	            let inches = match[2] ? parseInt(match[2]) : 0;
	            return feet * 12 + inches;
	        };

	        return toInches(a) - toInches(b);
	    });

		var htloption = '';
		var htoption = '<option value="">Select Height</option>';
		for (var i = 0; i < htres.length; i++) {
			htoption += '<option value="' + htres[i]['htvalue'] + '">' + htres[i]['htvalue'] + '</option>';
			ht = i + 1;
			htloption +='<li data-option-index="'+ht+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn " id="' + htres[i]['htvalue'] + '">' + htres[i]['htvalue'] + '</a></li>';
		}
		$('#height').append(htoption);
		$('#height-menu').append(htloption);
	}

	var wtres = alasql("select * from weight where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#weight').empty();
	$('#weight-menu').empty();
	var w = 0;
	if (wtres.length > 0) {
		var wloption = '';
		var woption = '<option value="">Select Weight</option>';
		for (var i = 0; i < wtres.length; i++) {
			woption += '<option value="' + wtres[i]['wtvalue'] + '">' + wtres[i]['wtvalue'] + '</option>';
			w = i + 1;
			wloption +='<li data-option-index="'+w+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn " id="' + wtres[i]['wtvalue'] + '">' + wtres[i]['wtvalue'] + '</a></li>';
		}
		$('#weight').append(woption);
		$('#weight-menu').append(wloption);
	}

	var ptres = alasql("select * from property where agencyid='" + parmres[0]['agencyid'] + "'");
	$('#property').empty();
	$('#property-menu').empty();
	var pt = 0;
	if (ptres.length > 0) {
		var ploption = '';
		var poption = '<option value="">Select Property</option>';
		for (var i = 0; i < ptres.length; i++) {
			poption += '<option value="' + ptres[i]['propvalue'] + '">' + ptres[i]['propvalue'] + '</option>';
			pt = i + 1;
			ploption +='<li data-option-index="'+pt+'" data-icon="false" class="" role="option" aria-selected="false"><a href="javascript:void(0);" tabindex="-1" class="ui-btn " id="' + ptres[i]['propvalue'] + '">' + ptres[i]['propvalue'] + '</a></li>';
		}
		$('#property').append(poption);
		$('#property-menu').append(ploption);
	}
});

$("#addlcomments1").change(function () {
	var comment = this.value;
	if ($('[name=addlcomments]').val() != "") {
		var comstring = $('[name=addlcomments]').val() + "; " + comment;
		$('[name=addlcomments]').val(comstring);
	}
	else {
		$('[name=addlcomments]').val(comment);
	}

}); 

/* $('#addlcomments1-menu').on('change', function() {
	var comment = this.value;
	alert(comment);
});
 */

//new
/* $(".manid").click(function () {
	alert($(this).id);
}); */
//end new

var jobnum = [], servee = [], documents = [], def = [], plf = [], caseno = [], ljr = [], court = [], courtcounty = [], serverid = [], subserverid = [], jobcaseinfo = [], qrandom = [], imgqures = [], queueid = [];

$("#complete").click(function () {
	//alert($("#how").val());
	document.getElementById("complete").disabled = true;
	var agencyid = parmres[0]['agencyid'];
	var jobsel = parmres[0]['jobsel'];
	var adrid = parmres[0]['adrid'];
	var imgid = parmres[0]['imgid'];
	var posttype = parmres[0]['posttype'];
	var loginres = alasql("select * from login where agencyid='" + agencyid + "'");
	var address = alasql("select * from addressn where adrid=" + adrid);
	var imgres = alasql("select * from imageiph where imgid=" + imgid);

	var addr = address[0]['addr'];
	var addr1 = address[0]['addr1'];
	var city = address[0]['city'];
	var state = address[0]['state'];
	var zip = address[0]['zip'];
	var addrid = address[0]['addrid'];
	var imgdata = imgres[0]['imgdata'];
	var filename = imgres[0]['imgname'];
	var filesize = imgdata.length;
	var usedloc = loginres[0]['usedloc'];

	//var postloc = "https://dcacompliant.net/ldpostattempt4.php";
	//var postloc = "https://ldmax.loyalpuppy.com/ldpostattempt4.php";
	var username = loginres[0]['username'];
	var password = loginres[0]['password'];
	var dlocation = loginres[0]['dlocation'];
	var usessl = loginres[0]['usessl'];
	/* if(usessl==1)
	{
		var postloc	= "https://"+dlocation;
	}
	else
	{
		var postloc	= "http://"+dlocation;
	} */
	
	var postloc	= "ldpostattempt4.php";
	var thduser = loginres[0]['thdusername'];
	var thdpass = loginres[0]['thdpassword'];

	var datetxt = $("#datetxt").val();
	var timetxt = $("#timetxt").val();
	var how = $("#how").val();
	var mannerarr = how.split('~');
	var mid = mannerarr[0];
	var manner = mannerarr[1];
	

	var title = $("#title").val();
	//var manner = $("#manner").val();
	var married = $("#married").val();
	var military = $("#military").val();
	var sex = $("#sex").val();
	var skin = $("#skin").val();
	var hair = $("#hair").val();
	var height = $("#height").val();
	var weight = $("#weight").val();
	var property = $("#property").val();
	var age = $("#age").val();
	var other = $("#other").val();
	var comments = $("[name=addlcomments]").val();
	var lw = $("#leftwith").val();

	var i = 0;
	var r = 0;
	var fd = [];
	var xhr = [];
	var jobsl = jobsel.split(";");
	var action = "completeJob";
	var webappexif = 1;
	var sucmsg = "";
	var failmsg = "";
	var errmsg = "";
	var finalmsg = "";

	if (navigator.onLine) {
		online = "yes";
	}
	else {
		online = "no";
		alert("Offline it will add to queue");
	}

	if(mid<1)
	{
		alert("Please Choose a Manner");
		document.getElementById("complete").disabled = false;
	}
	else
	{
		for (i = 0; i < jobsl.length; i++) {
			jobcaseinfo[i] = alasql("select * from jobs where jobnum=" + jobsl[i]);

			jobnum[i] = jobsl[i];
			servee[i] = jobcaseinfo[i][0]['servee'];
			documents[i] = jobcaseinfo[i][0]['documents'];
			def[i] = jobcaseinfo[i][0]['def'];
			plf[i] = jobcaseinfo[i][0]['plf'];
			caseno[i] = jobcaseinfo[i][0]['CaseNo'];
			ljr[i] = jobcaseinfo[i][0]['lawfirm'];
			court[i] = jobcaseinfo[i][0]['courtname'];
			courtcounty[i] = jobcaseinfo[i][0]['county'];
			serverid[i] = jobcaseinfo[i][0]['serverid'];
			subserverid[i] = jobcaseinfo[i][0]['subserverid'];

			(function (i) {
				fd[i] = new FormData();
				fd[i].append("imgdata", imgdata); fd[i].append("action", action);
				fd[i].append("filename", filename); fd[i].append("filesize", filesize);
				fd[i].append("u", username); fd[i].append("p", password);
				fd[i].append("dlocation", dlocation); fd[i].append("usessl", usessl);
				fd[i].append("thduser", thduser); fd[i].append("thdpass", thdpass);
				fd[i].append("o", agencyid); fd[i].append("j", jobnum[i]);
				fd[i].append("a", addrid); fd[i].append("servee", servee[i]);
				fd[i].append("addr", addr); fd[i].append("addr1", addr1);
				fd[i].append("city", city); fd[i].append("state", state);
				fd[i].append("zip", zip); fd[i].append("caseno", caseno[i]);
				fd[i].append("plf", plf[i]); fd[i].append("def", def[i]);
				fd[i].append("court", court[i]); fd[i].append("courtcounty", courtcounty[i]);
				fd[i].append("serverid", serverid[i]); fd[i].append("subserverid", subserverid[i]);
				fd[i].append("documents", documents[i]); fd[i].append("lawfirmjobref", ljr[i]);
				fd[i].append("d", datetxt); fd[i].append("t", timetxt);

				fd[i].append("webappexif", webappexif); fd[i].append("mid", mid);
				fd[i].append("ti", title); fd[i].append("lw", lw);
				fd[i].append("ma", married); fd[i].append("mi", military);
				fd[i].append("sc", comments); fd[i].append("sex", sex);
				fd[i].append("skin", skin); fd[i].append("hair", hair);
				fd[i].append("ht", height); fd[i].append("wt", weight);
				fd[i].append("age", age); fd[i].append("other", other);
				fd[i].append("prop", property); fd[i].append("manner", manner);
				fd[i].append("usedloc", usedloc);
				//fd[i].append("county", county);
				//fd[i].append("filename", queueItems[i]['filename']); fd[i].append("filesize", queueItems[i]['filesize']);
				//fd[i].append("latt", queueItems[i]['latt']); fd[i].append("longi", queueItems[i]['longi']);

				if (navigator.onLine) {
					//alert("test on");
					xhr[i] = new XMLHttpRequest();
					xhr[i].open('POST', postloc, true);
					//xhr[i].open('POST', "../dcacompliant_net/ldpostattempt3.php", true);

					xhr[i].onreadystatechange = function () {
						if (xhr[i].readyState == 4 && xhr[i].status == 200) {
							console.log(xhr[i].response);
							var resmsg = xhr[i].response;
							var resmar = resmsg.search("~");
							if(resmar>=0)
							{
								var resmsgarr = resmsg.split("~");
								var resmsgverf = resmsgarr[0];
							}
							else
							{
								var resmsgverf = resmsg;
							}
							if (resmsgverf == "OK") {
								if (posttype == "complete") {
									sucmsg += " Complete of Job: " + jobnum[i] + " Success ";
								}
								console.log(sucmsg);
							}
							else {
								qrandom[i] = getRandomString(10);
								if (posttype == "complete") {
									failmsg = failmsg + " Complete of Job: " + jobnum[i] + " Failed ";
								}

								alasql("INSERT INTO jobqueue (jobnum, imgid, action, username, password, dlocation, usessl, thduser, thdpass, webappexif, datetxt, timetxt, addrid, addr, addr1, city, state, zip, servee, CaseNo, lawfirm, documents, serverid, subserverid, plf, def, courtname, county, agencyid, how, title, lw, married, military, comments, sex, skin, hair, height, weight, age, other, property, qrandom, manner) VALUES (" + jobnum[i] + "," + imgid + ",'" + action + "','" + username + "','" + password + "','" + dlocation + "'," + usessl + ",'" + thduser + "','" + thdpass + "'," + webappexif + ",'" + datetxt + "','" + timetxt + "'," + addrid + ",'" + escapeRegex(addr) + "','" + escapeRegex(addr1) + "','" + escapeRegex(city) + "','" + state + "','" + zip + "','" + escapeRegex(servee[i]) + "','" + caseno[i] + "','" + ljr[i] + "','" + escapeRegex(documents[i]) + "','"+ serverid[i] + "','" + subserverid[i] + "','" + escapeRegex(plf[i]) + "','" + escapeRegex(def[i]) + "','" + escapeRegex(court[i]) + "','" + escapeRegex(courtcounty[i]) + "','" + agencyid + "','" + escapeRegex(mid) + "','" + escapeRegex(title) + "','" + escapeRegex(lw) + "','" + married + "','" + military + "','" + escapeRegex(comments) + "','" + sex + "','" + escapeRegex(skin) + "','" + escapeRegex(hair) + "','" + height + "','" + weight + "','" + escapeRegex(age) + "','" + escapeRegex(other) + "','" + escapeRegex(property) + "','" + qrandom[i] + "','" + escapeRegex(manner) + "')");

								errmsg = "Error";

								imgqures[i] = alasql("select queueid from jobqueue where qrandom='" + qrandom[i] + "'");
								queueid[i] = imgqures[i][0]['queueid'];

								failmsg = failmsg + " Added to Queue";

								
							}
							r++;
							if (r == jobsl.length) {
								//alert("Upload Complete");
								//sucmsg	+= ", Successfully Submitted ";
								finalmsg = sucmsg + " " + failmsg;
								if(errmsg=="")
								{
									alasql("DROP TABLE IF EXISTS paramsiph;");
									alert(finalmsg);	
									var imgqres = alasql("select * from jobqueue where imgid=" + imgid);
									if(imgqres.length<1)
									{								
										alasql("delete from imageiph where imgid="+imgid);	
									}
									alasql("CREATE TABLE IF NOT EXISTS paramsiph (paramid int(11) NOT NULL AUTO_INCREMENT, imgid int(11), posttype varchar(250), jobsel varchar(250), adrid int(11), agencyid varchar(150), PRIMARY KEY (paramid))");
									alasql("INSERT INTO paramsiph(agencyid) VALUES ('"+agencyid+"')");
									window.location = "index.html";
								}
								else
								{

									alasql("DROP TABLE IF EXISTS paramsiph;");

									alert(finalmsg);
									alasql("CREATE TABLE IF NOT EXISTS paramsiph (paramid int(11) NOT NULL AUTO_INCREMENT, imgid int(11), posttype varchar(250), jobsel varchar(250), adrid int(11), agencyid varchar(150), PRIMARY KEY (paramid))");
									alasql("INSERT INTO paramsiph(agencyid) VALUES ('" + agencyid + "')");
								
									window.location = "index.html";
								}
								/* window.setTimeout(function(){
									if(failmsg!="")
									{
										alert("Due To Bad Internet Response Not Received. Failed Jobs are: "+failmsg+" If it is already Uploaded, please press Clear Queue");
									}
									window.location = "index.html";
								}, 5500);	 */
								//}
								//$("#demo").html(sucmsg).delay(5000).fadeOut();

							}
						}
					}

					xhr[i].send(fd[i]);
				}
				else {
					//alert("test off");
					qrandom[i] = getRandomString(10);

					alasql("INSERT INTO jobqueue (jobnum, imgid, action, username, password, dlocation, usessl, thduser, thdpass, webappexif, datetxt, timetxt, addrid, addr, addr1, city, state, zip, servee, CaseNo, lawfirm, documents, serverid, subserverid, plf, def, courtname, county, agencyid, how, title, lw, married, military, comments, sex, skin, hair, height, weight, age, other, property, qrandom, manner) VALUES (" + jobnum[i] + "," + imgid + ",'" + action + "','" + username + "','" + password + "','" + dlocation + "'," + usessl + ",'" + thduser + "','" + thdpass + "'," + webappexif + ",'" + datetxt + "','" + timetxt + "'," + addrid + ",'" + escapeRegex(addr) + "','" + escapeRegex(addr1) + "','" + escapeRegex(city) + "','" + state + "','" + zip + "','" + escapeRegex(servee[i]) + "','" + caseno[i] + "','" + ljr[i] + "','" + escapeRegex(documents[i]) + "','" + serverid[i] + "','" + subserverid[i] + "','" + escapeRegex(plf[i]) + "','" + escapeRegex(def[i]) + "','" + escapeRegex(court[i]) + "','" + escapeRegex(courtcounty[i]) + "','" + agencyid + "','" + escapeRegex(mid) + "','" + escapeRegex(title) + "','" + escapeRegex(lw) + "','" + married + "','" + military + "','" + escapeRegex(comments) + "','" + sex + "','" + escapeRegex(skin) + "','" + escapeRegex(hair) + "','" + height + "','" + weight + "','" + escapeRegex(age) + "','" + escapeRegex(other) + "','" + escapeRegex(property) + "','" + qrandom[i] + "','" + escapeRegex(manner) + "')");

					failmsg = failmsg + " Complete of Job: " + jobnum[i] + " Added to Queue";
					imgqures[i] = alasql("select queueid from jobqueue where qrandom='" + qrandom[i] + "'");
					queueid[i] = imgqures[i][0]['queueid'];
					r++;


					if (r == jobsl.length) {

						alasql("DROP TABLE IF EXISTS paramsiph;");

						alert(failmsg);
						alasql("CREATE TABLE IF NOT EXISTS paramsiph (paramid int(11) NOT NULL AUTO_INCREMENT, imgid int(11), posttype varchar(250), jobsel varchar(250), adrid int(11), agencyid varchar(150), PRIMARY KEY (paramid))");
						alasql("INSERT INTO paramsiph(agencyid) VALUES ('" + agencyid + "')");
						
						window.location = "index.html";

					}
				}

			})(i);


		}
	}
});

$("#toqueue").click(function () {
	document.getElementById("toqueue").disabled = true;
	var agencyid = parmres[0]['agencyid'];
	var jobsel = parmres[0]['jobsel'];
	var adrid = parmres[0]['adrid'];
	var imgid = parmres[0]['imgid'];
	var posttype = parmres[0]['posttype'];
	var loginres = alasql("select * from login where agencyid='" + agencyid + "'");
	var address = alasql("select * from addressn where adrid=" + adrid);
	var imgres = alasql("select * from imageiph where imgid=" + imgid);

	var addr = address[0]['addr'];
	var addr1 = address[0]['addr1'];
	var city = address[0]['city'];
	var state = address[0]['state'];
	var zip = address[0]['zip'];
	var addrid = address[0]['addrid'];
	var imgdata = imgres[0]['imgdata'];
	var filename = imgres[0]['imgname'];
	var filesize = imgdata.length;
	var usedloc = loginres[0]['usedloc'];

	//var postloc = "https://dcacompliant.net/ldpostattempt4.php";
	//var postloc = "https://ldmax.loyalpuppy.com/ldpostattempt4.php";
	var username = loginres[0]['username'];
	var password = loginres[0]['password'];
	var dlocation = loginres[0]['dlocation'];
	var usessl = loginres[0]['usessl'];
	/* if(usessl==1)
	{
		var postloc	= "https://"+dlocation;
	}
	else
	{
		var postloc	= "http://"+dlocation;
	} */
	
	var postloc	= "ldpostattempt4.php";
	
	var thduser = loginres[0]['thdusername'];
	var thdpass = loginres[0]['thdpassword'];

	var datetxt = $("#datetxt").val();
	var timetxt = $("#timetxt").val();
	var how = $("#how").val();
	var mannerarr = how.split('~');
	var mid = mannerarr[0];
	var manner = mannerarr[1];

	var title = $("#title").val();
	//var manner = $("#manner").val();
	var married = $("#married").val();
	var military = $("#military").val();
	var sex = $("#sex").val();
	var skin = $("#skin").val();
	var hair = $("#hair").val();
	var height = $("#height").val();
	var weight = $("#weight").val();
	var property = $("#property").val();
	var age = $("#age").val();
	var other = $("#other").val();
	var comments = $("[name=addlcomments]").val();
	var lw = $("#leftwith").val();

	var i = 0;
	var r = 0;
	var fd = [];
	var xhr = [];
	var jobsl = jobsel.split(";");
	var action = "completeJob";
	var webappexif = 1;
	var sucmsg = "";
	var failmsg = "";
	var errmsg = "";

	if(mid<1)
	{
		alert("Please Choose a Manner");
		document.getElementById("toqueue").disabled = false;
	}
	else
	{
		
		for (i = 0; i < jobsl.length; i++) {
			jobcaseinfo[i] = alasql("select * from jobs where jobnum=" + jobsl[i]);

			jobnum[i] = jobsl[i];
			servee[i] = jobcaseinfo[i][0]['servee'];
			documents[i] = jobcaseinfo[i][0]['documents'];
			def[i] = jobcaseinfo[i][0]['def'];
			plf[i] = jobcaseinfo[i][0]['plf'];
			caseno[i] = jobcaseinfo[i][0]['CaseNo'];
			ljr[i] = jobcaseinfo[i][0]['lawfirm'];
			court[i] = jobcaseinfo[i][0]['courtname'];
			courtcounty[i] = jobcaseinfo[i][0]['county'];
			serverid[i] = jobcaseinfo[i][0]['serverid'];
			subserverid[i] = jobcaseinfo[i][0]['subserverid'];

			(function (i) {
				qrandom[i] = getRandomString(10);

				alasql("INSERT INTO jobqueue (jobnum, imgid, action, username, password, dlocation, usessl, thduser, thdpass, webappexif, datetxt, timetxt, addrid, addr, addr1, city, state, zip, servee, CaseNo, lawfirm, documents, serverid, subserverid, plf, def, courtname, county, agencyid, how, title, lw, married, military, comments, sex, skin, hair, height, weight, age, other, property, qrandom, manner) VALUES (" + jobnum[i] + "," + imgid + ",'" + action + "','" + username + "','" + password + "','" + dlocation + "'," + usessl + ",'" + thduser + "','" + thdpass + "'," + webappexif + ",'" + datetxt + "','" + timetxt + "'," + addrid + ",'" + escapeRegex(addr) + "','" + escapeRegex(addr1) + "','" + escapeRegex(city) + "','" + state + "','" + zip + "','" + escapeRegex(servee[i]) + "','" + caseno[i] + "','" + ljr[i] + "','" + escapeRegex(documents[i]) + "','" + serverid[i] + "','" + subserverid[i] + "','" + escapeRegex(plf[i]) + "','" + escapeRegex(def[i]) + "','" + escapeRegex(court[i]) + "','" + escapeRegex(courtcounty[i]) + "','" + agencyid + "','" + escapeRegex(mid) + "','" + escapeRegex(title) + "','" + escapeRegex(lw) + "','" + married + "','" + military + "','" + escapeRegex(comments) + "','" + sex + "','" + escapeRegex(skin) + "','" + escapeRegex(hair) + "','" + height + "','" + weight + "','" + escapeRegex(age) + "','" + escapeRegex(other) + "','" + escapeRegex(property) + "','" + qrandom[i] + "','" + escapeRegex(manner) + "')");

				failmsg = failmsg + " Complete of Job: " + jobnum[i] + " Added to Queue";
				imgqures[i] = alasql("select queueid from jobqueue where qrandom='" + qrandom[i] + "'");
				queueid[i] = imgqures[i][0]['queueid'];
				r++;


				if (r == jobsl.length) {

					alasql("DROP TABLE IF EXISTS paramsiph;");

					alert(failmsg);
					alasql("CREATE TABLE IF NOT EXISTS paramsiph (paramid int(11) NOT NULL AUTO_INCREMENT, imgid int(11), posttype varchar(250), jobsel varchar(250), adrid int(11), agencyid varchar(150), PRIMARY KEY (paramid))");
					alasql("INSERT INTO paramsiph(agencyid) VALUES ('" + agencyid + "')");
					
					window.location = "index.html";

				}
			})(i);
		}
	}
});

$(".backspan").click(function () {
	window.location = "address.html";
});

function escapeRegex(str) {
	//return str.toString().replace(/[^a-zA-Z0-9\-.$\/+% !"#&\',()\*:;<=>?@\[\]\^_{}~\\\`]/g, '\\$&');
	if (str!= "") {
		str = str.toString().replace(/'/g, "\\'");
		str = str.replace(/"/g, "\\\"");
	}
	return str;
}
function getRandomString(length) {
	var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	var result = '';
	for (var i = 0; i < length; i++) {
		result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
	}
	return result;
}
$('#addlcomments').on('input', function () {
    let cursorPos = this.selectionStart;
    let val = $(this).val();
    let words = val.split(/\s+/).map(word => {
        if (word.length === 0) return '';
        let firstChar = word.charAt(0);
        let rest = word.slice(1); 
        if (firstChar === firstChar.toLowerCase()) {
            return firstChar.toUpperCase() + rest;
        }
        return word;
    });
    let updatedVal = words.join(' ');
    $(this).val(updatedVal); 
    this.setSelectionRange(cursorPos, cursorPos);
});
$('#leftwith').on('input', function () {
    let cursorPos = this.selectionStart;
    let val = $(this).val();
    let words = val.split(/\s+/).map(word => {
        if (word.length === 0) return '';
        let firstChar = word.charAt(0);
        let rest = word.slice(1); 
        if (firstChar === firstChar.toLowerCase()) {
            return firstChar.toUpperCase() + rest;
        }
        return word;
    });
    let updatedVal = words.join(' ');
    $(this).val(updatedVal); 
    this.setSelectionRange(cursorPos, cursorPos);
});
$(document).on('input', '.select2-search__field', function () {
    let cursorPos = this.selectionStart;
    let val = $(this).val();
    let words = val.split(/\s+/).map(word => {
        if (word.length === 0) return '';
        let firstChar = word.charAt(0);
        let rest = word.slice(1); 
        if (firstChar === firstChar.toLowerCase()) {
            return firstChar.toUpperCase() + rest;
        }
        return word;
    });
    let updatedVal = words.join(' ');
    $(this).val(updatedVal); 
    this.setSelectionRange(cursorPos, cursorPos);
});
$('#title').select2({
    placeholder: 'Select or type title',
    tags: true,  
    language: {
        noResults: function () {
            return "Press Enter to use this";
        }
    },
    escapeMarkup: function (markup) {
        return markup;
    }
});