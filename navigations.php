    <nav class="navbar navbar-vertical navbar-expand-xl">
        <script>
          var navbarStyle = window.config.config.phoenixNavbarStyle;
          if (navbarStyle && navbarStyle !== 'transparent') {
            document.querySelector('body').classList.add(`navbar-${navbarStyle}`);
          }
        </script>
        <div class="collapse navbar-collapse" id="navbarVerticalCollapse">
          <div class="navbar-vertical-content">
            <ul class="navbar-nav flex-column" id="navbarVerticalNav">
              <li class="nav-item">
                <div class="nav-item-wrapper">
                  <a class="nav-link label-1 link-dashboard" href="javascript:void();" id="homel" name="homel">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon"><span data-feather="home"></span></span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Home</span>
                      </span>
                    </div>
                  </a>
                </div>
                <div class="nav-item-wrapper">
                  <a class="nav-link label-1  link-report" href="javascript:void();" id="agl" name="agl">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="briefcase"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                          <span class="nav-link-text">Agencies</span>
                      </span>
                    </div>
                  </a>
                </div>  
              </li>  
              <hr />
                <div class="nav-item-wrapper"><a class="nav-link label-1 link-settings" href="javascript:void();" id="jobql" name="jobql">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="list"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Manage Queue</span>
                      </span>
                    </div>
                  </a>
                </div>
                <div class="nav-item-wrapper"><a class="nav-link label-1 link-customer" href="jobscreen.html" id="jobscreen" name="jobscreen">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="list"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Open Jobs</span>
                      </span>
                    </div>
                    </a>
                </div>
                 <hr />
                <div class="nav-item-wrapper"><a class="nav-link label-1 link-customer" href="javascript:void();" id="gall" name="gall">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="image"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Temp Image Queue</span>
                      </span>
                    </div>
                    </a>
                </div>
                <div class="nav-item-wrapper"><a class="nav-link label-1 link-customer" href="javascript:void();" id="clearimg" name="clearimg">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="image"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Clear Image Queue</span>
                      </span>
                    </div>
                    </a>
                </div>
                 <hr />
                <div class="nav-item-wrapper"><a class="nav-link label-1 link-server"  href="javascript:void();" id="clrdb" name="clrdb">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="database"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Clean Database</span>
                      </span>
                    </div>
                    </a>
                </div>

                <div class="nav-item-wrapper"><a class="nav-link label-1 link-server" href="javascript:void();" id="clrstrg" name="clrstrg">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="server"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Clear Storage</span>
                      </span>
                    </div>
                    </a>
                </div>
                <hr />
                <div class="nav-item-wrapper"><a class="nav-link label-1 link-server"  href="map.html" id="linkmap" name="linkmap">
                    <div class="d-flex align-items-center">
                      <span class="nav-link-icon">
                        <span data-feather="database"></span>
                      </span>
                      <span class="nav-link-text-wrapper">
                        <span class="nav-link-text">Map</span>
                      </span>
                    </div>
                    </a>
                </div>
            </ul>
          </div>
        </div>
        <div class="navbar-vertical-footer">
          <button class="btn navbar-vertical-toggle border-0 fw-semi-bold w-100 white-space-nowrap d-flex align-items-center collapse-field"></button>
        </div>
    </nav>

    <nav class="navbar navbar-top fixed-top navbar-expand" id="navbarDefault">
        <div class="collapse navbar-collapse justify-content-between">
          <div class="navbar-logo hide-toggle">
            <button class="btn navbar-toggler navbar-toggler-humburger-icon hover-bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#navbarVerticalCollapse" aria-controls="navbarVerticalCollapse" aria-expanded="false" aria-label="Toggle Navigation"><span class="navbar-toggle-icon"><span class="toggle-line"></span></span></button>
            <a class="navbar-brand me-1 me-sm-3">
              <div class="d-flex align-items-center">
                <span class="d-flex"><img src="assets/images/rocketservebg_whitebg.png" alt="Rocketserve" class="mainlogo"/>
                </span>
              </div>
            </a>
          </div>
          <ul class="navbar-nav navbar-nav-icons flex-row">
            <li class="nav-item">
              <div class="theme-control-toggle fa-icon-wait px-2" style="opacity: 1;">
                <input class="form-check-input ms-0 theme-control-toggle-input" type="checkbox" data-theme-control="phoenixTheme" value="dark" id="themeControlToggle" />
                <label class="mb-0 theme-control-toggle-label theme-control-toggle-light" for="themeControlToggle" data-bs-toggle="tooltip" data-bs-placement="left" title="Switch theme"><span class="icon" data-feather="moon"></span></label>
                <label class="mb-0 theme-control-toggle-label theme-control-toggle-dark" for="themeControlToggle" data-bs-toggle="tooltip" data-bs-placement="left" title="Switch theme"><span class="icon" data-feather="sun"></span></label>
              </div>
            </li>
          </ul>
        </div>
    </nav>