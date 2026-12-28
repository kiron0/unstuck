#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<string> names(n);
    for (string& name : names) cin >> name;

    vector<array<int, 26>> step(1);
    vector<int> guests(1);
    for (const string& name : names) {
        int at = 0;
        for (char letter : name) {
            if (!step[at][letter - 'a']) {
                step[at][letter - 'a'] = step.size();
                step.push_back({});
                guests.push_back(0);
            }
            at = step[at][letter - 'a'];
            guests[at]++;
        }
    }

    for (const string& name : names) {
        size_t length = 0;
        int at = 0;
        while (length < name.size()) {
            at = step[at][name[length] - 'a'];
            length++;
            if (guests[at] == 1) break;
        }
        cout << name.substr(0, length) << '\n';
    }
}
