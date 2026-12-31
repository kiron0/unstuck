#include <bits/stdc++.h>
using namespace std;

bool mirror(const string &word, size_t low, size_t high) {
    while (low < high && word[low] == word[high]) {
        low++;
        high--;
    }
    return low >= high;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    while (n--) {
        string word;
        cin >> word;
        size_t low = 0, high = word.size() - 1;
        while (low < high && word[low] == word[high]) {
            low++;
            high--;
        }
        if (low >= high) cout << "mirror\n";
        else if (mirror(word, low + 1, high) || mirror(word, low, high - 1)) cout << "almost\n";
        else cout << "no\n";
    }
}
