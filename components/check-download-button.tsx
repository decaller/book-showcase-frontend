import { IconDownload } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";

export function CheckDownloadButton() {
  return (
    <div className="flex w-full items-center space-x-2">
      <Button variant="secondary" className="flex-grow">
        Work Details
      </Button>
      <Button size="icon" variant="secondary" aria-label="Download">
        <IconDownload className="h-4 w-4" />
      </Button>
    </div>
  );
}
