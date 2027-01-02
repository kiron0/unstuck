#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 26>> children(1);
    vector<bool> complete(1);
    string word, text;
    while (n--) {
        cin >> word;
        int node = 0;
        for (int i = int(word.size()) - 1; i >= 0; i--) {
            int next = children[node][word[i] - 'a'];
            if (next == 0) {
                next = children[node][word[i] - 'a'] = int(children.size());
                children.push_back({});
                complete.push_back(false);
            }
            node = next;
        }
        complete[node] = true;
    }
    cin >> text;
    const int length = int(text.size());
    for (int end = 0; end < length; end++) {
        int node = 0, longest = 0;
        for (int i = end; i >= 0; i--) {
            node = children[node][text[i] - 'a'];
            if (node == 0) break;
            if (complete[node]) longest = end - i + 1;
        }
        cout << longest << (end + 1 < length ? " " : "\n");
    }
}
