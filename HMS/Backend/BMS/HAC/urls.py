from django.urls import path
from django.conf import settings
from . import views
from django.conf.urls.static import static

urlpatterns = [
   
    path('owner/',views.register_owner),
    path('tenent/',views.register_tenent),
    path('login/',views.tenant_login),
    path('verify/',views.owner_login),
    path('details/<path:email>/', views.get_hostel_step3),
    path('owner_props/', views.get_properties_listing),
    path('tenentbeds/', views.registerbeds),
    path('apartmentbeds/', views.registerapartmentbeds),
    path('commercialbeds/', views.registercommercialbeds),
    path('getbeds/<path:email>/', views.get_tenantsbeds),
    path('getapartmentbeds/<path:email>/', views.get_apartmentbeds),
    path('getcommercialbeds/<path:email>/', views.get_commercialbeds),
    path('deletehostel/<str:phone>/', views.delete_hostel_tenant),
    path('deleteapartment/<str:phone>/', views.delete_apartment_tenant),
    path('deletecommercial/<str:phone>/', views.delete_commercial_tenant),
     path('updatehostel/<str:phone>/', views.update_hostel_tenant),
    path('updateapartment/<str:phone>/', views.update_apartment_tenant),
    path('updatecommercial/<str:phone>/', views.update_commercial_tenant),
    path('all-owners-data/', views.get_all_steps_data, name='all_owners_data'),
    path('update_status/', views.update_status),
    path('tenantdetails/<str:email>/', views.tenantdetails),
    path('tenantdetails/<path:email>/', views.tenant_by_email),
    path('owner-admin/', views.owner_admin_list),
    path('owner_data/<path:email>/', views.get_owner_full_details),
    path('owner-status/<path:email>/', views.update_owner_status),
    path('check-owner-status/<path:email>/', views.check_owner_status),


    path('tenantdetails/<str:email>/', views.tenantdetails), 
    path('send_request/', views.send_join_request),
    path('owner_requests/<path:email>/', views.owner_requests),
    path('update_request_status/', views.update_request_status),
    # path('tenant_notifications/<path:email>/', views.tenant_notifications),
    path('tenant_notifications/<path:email>/', views.tenant_notifications),


    path('create-issue/', views.create_issue),
    path('owner-issues/<path:email>/', views.owner_issues),
    path('tenant-issues/<path:email>/', views.tenant_issues),
    path('update-issue-status/<int:issue_id>/', views.update_issue_status),
    path('update-issue-comment/<int:issue_id>/', views.update_issue_comment),
    path('delete-issue/<int:issue_id>/',views. delete_issue), 
    path('update-issue/<int:id>/', views.update_issue),
    
 
    
    
    
    path('check_request_status/<path:tenant_email>/<path:owner_email>/<path:property_name>/', views.check_request_status),
    path('withdraw_request/', views.withdraw_request),
    path('forgot-password/', views.forgot_password, name='forgot_password'),
    path('reset-password/<str:token>/', views.reset_password, name='reset_password'),
    path('delete_tenent_request/<path:email>/', views.delete_tenent_request),
    path('admin_home/', views.admin_home),
    path('get_all_property_basic_details/', views.get_all_property_basic_details),
    path('suspension_reason/', views.suspension_reason),
    path('get_suspension_reason/<path:email>/', views.get_suspension_reason),
    path('payment-details/<path:email>/', views.get_tenant_payment_details),
]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

