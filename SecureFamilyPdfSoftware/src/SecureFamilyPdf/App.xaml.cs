using System.Windows;
using Microsoft.Extensions.DependencyInjection;
using SecureFamilyPdf.ViewModels;
using Application = System.Windows.Application;

namespace SecureFamilyPdf;

/// <summary>
/// Main application class with simplified startup.
/// </summary>
public partial class App : Application
{
    private IServiceProvider? _serviceProvider;

    protected override void OnStartup(StartupEventArgs e)
    {
        try
        {
            // Create service provider
            _serviceProvider = CreateServiceProvider();
            
            // Create and show the main window
            var mainWindow = _serviceProvider.GetRequiredService<Views.MainWindow>();
            mainWindow.Show();
            
            // Set as main window
            MainWindow = mainWindow;
            
            base.OnStartup(e);
        }
        catch (System.Exception ex)
        {
            System.Windows.MessageBox.Show($"Failed to start application: {ex.Message}", 
                          "Startup Error", 
                          System.Windows.MessageBoxButton.OK, 
                          System.Windows.MessageBoxImage.Error);
            Shutdown(1);
        }
    }

    private static IServiceProvider CreateServiceProvider()
    {
        var services = new ServiceCollection();
        
        // Register view models
        services.AddTransient<MainWindowViewModel>();
        
        // Register views
        services.AddTransient<Views.MainWindow>();
        
        return services.BuildServiceProvider();
    }
}
