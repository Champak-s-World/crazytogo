
(function(){
  function enc(v){return encodeURIComponent(v || '');}
  function val(form, name){var el=form.querySelector('[name="'+name+'"]'); return el ? el.value.trim() : '';}
  function setupForm(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var subject='CrazyToGo Holiday Enquiry';
      var lines=[];
      ['name','contact_no','email','travel_Date','travel_date','travel_from','destination','no_of_nights','adult','child','infant','hotel','meal_plan','sightseeing','any_other_requirements','message'].forEach(function(n){
        var v=val(form,n); if(v) lines.push(n.replace(/_/g,' ')+': '+v);
      });
      var body=lines.join('\n');
      var mail='mailto:info@crazytogo.com?subject='+enc(subject)+'&body='+enc(body);
      window.location.href=mail;
      var box=document.createElement('div');
      box.className='static-form-note';
      box.innerHTML='<strong>Static site notice:</strong> Your email app should open with this enquiry. You can also call 8400002228 / 8400002230 if the email app does not open.';
      form.appendChild(box);
    });
  }
  document.querySelectorAll('form').forEach(setupForm);
})();
