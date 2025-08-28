import { useState } from 'react';
import { Download, Upload, Database, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { userStorage } from '@/lib/userStorage';
import { useToast } from '@/hooks/use-toast';

const UserDataManager = () => {
  const [importData, setImportData] = useState('');
  const [showImport, setShowImport] = useState(false);
  const { toast } = useToast();

  const handleExport = () => {
    try {
      const data = userStorage.exportUsers();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'digital-gleam-users-backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Export successful",
        description: "User data has been exported to your device.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export user data.",
        variant: "destructive",
      });
    }
  };

  const handleImport = () => {
    if (!importData.trim()) {
      toast({
        title: "Import failed",
        description: "Please enter valid JSON data.",
        variant: "destructive",
      });
      return;
    }

    try {
      const success = userStorage.importUsers(importData);
      if (success) {
        toast({
          title: "Import successful",
          description: "User data has been imported successfully.",
        });
        setImportData('');
        setShowImport(false);
        // Reload the page to reflect changes
        window.location.reload();
      } else {
        toast({
          title: "Import failed",
          description: "Invalid data format or structure.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Import failed",
        description: "Failed to import user data.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Database className="w-5 h-5" />
          <span>User Data Management</span>
        </CardTitle>
        <CardDescription>
          Export and import user data for backup and restoration purposes
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            This feature allows you to backup your user data locally. Data is stored securely in your browser's local storage.
          </AlertDescription>
        </Alert>

        <div className="flex space-x-3">
          <Button
            onClick={handleExport}
            variant="outline"
            className="flex-1"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button
            onClick={() => setShowImport(!showImport)}
            variant="outline"
            className="flex-1"
          >
            <Upload className="w-4 h-4 mr-2" />
            Import Data
          </Button>
        </div>

        {showImport && (
          <div className="space-y-3 p-4 border border-border/50 rounded-lg bg-background/50">
            <div className="space-y-2">
              <label className="text-sm font-medium">Paste JSON data:</label>
              <textarea
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
                placeholder="Paste your exported JSON data here..."
                className="w-full h-32 p-3 text-sm border border-border/50 rounded-md bg-background resize-none"
              />
            </div>
            <div className="flex space-x-2">
              <Button
                onClick={handleImport}
                size="sm"
                className="flex-1"
              >
                Import
              </Button>
              <Button
                onClick={() => {
                  setShowImport(false);
                  setImportData('');
                }}
                variant="outline"
                size="sm"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UserDataManager;
