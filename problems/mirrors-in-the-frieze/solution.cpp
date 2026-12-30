#include <bits/stdc++.h>
using namespace std;

struct Part {
    array<int, 26> larger{};
    int size = 0, link = 0;
    long long count = 0;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string row;
    cin >> row;
    int n = int(row.size());
    vector<Part> parts(2);
    parts.reserve(n + 2);
    parts[0].size = -1;
    int longest = 1;
    auto fitting = [&](int part, int end) {
        while (true) {
            int start = end - parts[part].size - 1;
            if (start >= 0 && row[start] == row[end]) return part;
            part = parts[part].link;
        }
    };
    for (int end = 0; end < n; end++) {
        int tile = row[end] - 'a';
        int inner = fitting(longest, end);
        if (!parts[inner].larger[tile]) {
            Part part;
            part.size = parts[inner].size + 2;
            part.link = inner ? parts[fitting(parts[inner].link, end)].larger[tile] : 1;
            parts[inner].larger[tile] = int(parts.size());
            parts.push_back(part);
        }
        longest = parts[inner].larger[tile];
        parts[longest].count++;
    }
    long long value = 0;
    for (int i = int(parts.size()) - 1; i > 1; i--) {
        parts[parts[i].link].count += parts[i].count;
        value = max(value, parts[i].count * parts[i].size);
    }
    cout << parts.size() - 2 << ' ' << value << '\n';
}
