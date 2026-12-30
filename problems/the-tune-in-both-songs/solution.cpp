#include <bits/stdc++.h>
using namespace std;

struct Place {
    array<int, 26> ways{};
    int link = -1, size = 0;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string first, second;
    cin >> first >> second;
    vector<Place> places(1);
    places.reserve(2 * first.size() + 1);
    int last = 0;
    for (char note : first) {
        int letter = note - 'a';
        int now = int(places.size());
        places.emplace_back();
        places[now].size = places[last].size + 1;
        int place = last;
        while (place >= 0 && !places[place].ways[letter]) {
            places[place].ways[letter] = now;
            place = places[place].link;
        }
        last = now;
        if (place < 0) {
            places[now].link = 0;
            continue;
        }
        int next = places[place].ways[letter];
        if (places[next].size == places[place].size + 1) {
            places[now].link = next;
            continue;
        }
        int copy = int(places.size());
        places.push_back(places[next]);
        places[copy].size = places[place].size + 1;
        while (place >= 0 && places[place].ways[letter] == next) {
            places[place].ways[letter] = copy;
            place = places[place].link;
        }
        places[next].link = places[now].link = copy;
    }
    int place = 0, length = 0, best = 0, end = 0;
    for (int i = 0; i < int(second.size()); i++) {
        int letter = second[i] - 'a';
        while (place && !places[place].ways[letter]) {
            place = places[place].link;
            length = places[place].size;
        }
        if (places[place].ways[letter]) {
            place = places[place].ways[letter];
            length++;
        }
        if (length > best) {
            best = length;
            end = i + 1;
        }
    }
    cout << best << '\n' << (best ? second.substr(end - best, best) : "-") << '\n';
}
