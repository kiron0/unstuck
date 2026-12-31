#include <bits/stdc++.h>
using namespace std;

vector<string> words;
size_t columns;
array<int, 26> digits;
array<bool, 26> leading;
array<bool, 10> used;

int choose(size_t column, size_t row, int sum, int letter, int digit);

int explore(size_t column, size_t row, int sum) {
    if (column == columns) return sum == 0;
    if (row == words.size()) return explore(column + 1, 0, sum / 10);

    const string &word = words[row];
    int letter = column < word.size() ? word[word.size() - 1 - column] - 'a' : -1;
    int known = letter < 0 ? 0 : digits[letter];
    if (row + 1 == words.size()) {
        if (known < 0) return choose(column, row, sum, letter, sum % 10);
        return known == sum % 10 ? explore(column, row + 1, sum) : 0;
    }
    if (known >= 0) return explore(column, row + 1, sum + known);
    int ways = 0;
    for (int digit = 0; digit < 10; digit++) ways += choose(column, row, sum, letter, digit);
    return ways;
}

int choose(size_t column, size_t row, int sum, int letter, int digit) {
    if (used[digit] || (digit == 0 && leading[letter])) return 0;
    digits[letter] = digit;
    used[digit] = true;
    int ways = explore(column, row + 1, row + 1 == words.size() ? sum : sum + digit);
    digits[letter] = -1;
    used[digit] = false;
    return ways;
}

int main() {
    int n;
    cin >> n;
    words.resize(n + 1);
    digits.fill(-1);
    for (string &word : words) {
        cin >> word;
        columns = max(columns, word.size());
        if (word.size() > 1) leading[word[0] - 'a'] = true;
    }
    cout << explore(0, 0, 0) << '\n';
}
