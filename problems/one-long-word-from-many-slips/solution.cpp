#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string word, slip;
    while (n--) {
        cin >> slip;
        size_t shared = min(word.size(), slip.size());
        string text = slip + "#" + word.substr(word.size() - shared);
        vector<int> border(text.size());
        for (size_t i = 1; i < text.size(); i++) {
            int length = border[i - 1];
            while (length > 0 && text[i] != text[length]) length = border[length - 1];
            border[i] = text[i] == text[length] ? length + 1 : 0;
        }
        word += slip.substr(border.back());
    }
    cout << word << "\n";
}
