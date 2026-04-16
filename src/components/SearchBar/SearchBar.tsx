import { Input } from '../common/Input';
import { useNotes } from '../../hooks/useNotes';

export function SearchBar() {
  const { state, setSearchTerm } = useNotes();
  return (
    <Input
      type="search"
      placeholder="搜索笔记..."
      value={state.searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}
